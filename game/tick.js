/**
 * 游戏主循环 — 每秒执行一次
 */

import { state, getCurrentSpeed, getAllBonuses, autoSave, recalcStats, checkPregnancy, addNpc } from './state.js'
import { getRandomEvent, getNextEventCooldown } from './events.js'
import { DUNGEONS } from './formulas.js'
import { getBuildingOutput } from './cave.js'

let tickTimer = null
let saveCounter = 0
let statCounter = 0
let npcCounter = 0
let lastDayChecked = parseInt(localStorage.getItem('lastDayChecked') || '-1')

export function startTick() {
  if (tickTimer) return
  tickTimer = setInterval(tick, 1000)
}

export function stopTick() {
  if (tickTimer) {
    clearInterval(tickTimer)
    tickTimer = null
  }
}

function tick() {
  if (state.tribulation) return

  // 每日重置检查（门派任务等）
  const today = new Date().getDate()
  if (today !== lastDayChecked) {
    lastDayChecked = today
    localStorage.setItem('lastDayChecked', today.toString())
    state.sectDailyDone = false
    state.sectDailyTask = null
  }

  const speed = getCurrentSpeed()
  const bonuses = getAllBonuses()
  const resourceMult = 1 + bonuses.resourceBonus
  const expMult = 1 + (bonuses.expBonus || 0)

  // 1. 修炼
  state.exp += Math.floor(speed * expMult)
  state.totalExp += Math.floor(speed * expMult)

  // 2. 灵石
  const stoneGain = Math.max(1, Math.floor(speed * 0.1 * resourceMult))
  state.spiritStones += stoneGain
  state.totalStones += stoneGain

  // 3. 材料（筑基开始）
  if (state.realmIndex >= 1) {
    const baseMat = state.realmIndex * 0.5
    const matGain = Math.floor(baseMat * resourceMult)
    if (matGain > 0) state.materials += matGain
  }

  // 4. 药草（金丹开始，每秒产出）
  if (state.realmIndex >= 2) {
    const herbGain = Math.max(1, Math.floor(state.realmIndex * 0.3 * resourceMult))
    state.herbs += herbGain
  }

  // 5. 灵液（炼体资源，基于境界）
  if (state.realmIndex >= 1) {
    state.spiritLiquid += Math.max(1, Math.floor(state.realmIndex * 0.5))
  }

  // 5. 洞府产出
  tickCave(resourceMult)

  // 6. 秘境
  if (state.dungeonActive) tickDungeon(resourceMult)

  // 7. 炼丹
  if (state.alchemyQueue) tickAlchemy()

  // 8. 机缘事件
  if (state.unlockedFeatures.includes('events')) {
    if (state.eventCooldown > 0) {
      state.eventCooldown--
    } else if (!state.currentEvent) {
      state.currentEvent = getRandomEvent()
      state.eventCooldown = getNextEventCooldown()
    }
  }

  // 9. 符篆过期清理
  const now = Date.now()
  state.activeTalismans = state.activeTalismans.filter(t => now < t.endTime)

  // 10. 属性重算（每10秒）
  statCounter++
  if (statCounter >= 10) {
    statCounter = 0
    recalcStats()
  }

  // 11. NPC 怀孕检查（每30秒）
  npcCounter++
  if (npcCounter >= 30) {
    npcCounter = 0
    checkPregnancy()
    // 随机生成NPC（每30秒有5%概率）
    if (state.npcs.length < 100 && Math.random() < 0.05) {
      const sources = ['wander', 'dungeon', 'event']
      const source = sources[Math.floor(Math.random() * sources.length)]
      addNpc(source)
    }
  }

  // 12. 自动存档
  saveCounter++
  if (saveCounter >= 30) {
    saveCounter = 0
    autoSave()
    state.lastSaveTime = Date.now()
  }
}

function tickCave(resourceMult) {
  const buildings = state.caveBuildings
  if (buildings.meat > 0) state.spiritLiquid += Math.floor(getBuildingOutput('meat', buildings.meat) * resourceMult * 0.5)
  if (buildings.wood > 0) state.materials += Math.floor(getBuildingOutput('wood', buildings.wood) * resourceMult * 0.3)
  if (buildings.herb > 0) state.materials += Math.floor(getBuildingOutput('herb', buildings.herb) * resourceMult * 0.5)
  if (buildings.ore > 0) state.materials += Math.floor(getBuildingOutput('ore', buildings.ore) * resourceMult * 0.4)
}

function tickDungeon(resourceMult) {
  const dungeon = DUNGEONS.find(d => d.id === state.dungeonLevel)
  if (!dungeon) { state.dungeonActive = false; return }
  if (state.spiritStones < dungeon.stoneCost) { state.dungeonActive = false; return }

  state.spiritStones -= dungeon.stoneCost
  state.dungeonProgress += 1

  if (state.dungeonProgress >= 10) {
    state.dungeonProgress = 0
    state.materials += Math.floor(dungeon.matPerTick * 2 * resourceMult)
    state.dungeonClears++
  }
}

function tickAlchemy() {
  const now = Date.now()
  if (now >= state.alchemyQueue.startTime + state.alchemyQueue.duration) {
    // 突破丹加入突破丹库存，普通丹药加入pills
    if (state.alchemyQueue.isBreakthroughPill) {
      const pillId = state.alchemyQueue.id
      state.breakthroughPills[pillId] = (state.breakthroughPills[pillId] || 0) + (state.alchemyQueue.pillCount || 1)
    } else {
      state.pills += state.alchemyQueue.pillCount || 1
    }

    state.alchemyExp += state.alchemyQueue.expGain || 10

    const required = state.alchemyLevel * 50
    if (state.alchemyExp >= required) {
      state.alchemyLevel++
      state.alchemyExp = 0
    }
    state.alchemyQueue = null
  }
}
