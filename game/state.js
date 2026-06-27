/**
 * 游戏状态管理 — Vue3 reactive 全局单例
 */

import { reactive } from 'vue'
import { REALMS, getExpRequired, getCultivationSpeed, getRealmDisplayName } from './realms.js'
import { loadGame, saveGame as _saveGame, calcOfflineGain } from './storage.js'
import { TECHNIQUES, getTechniqueById, calcTechniqueBonuses } from './techniques.js'
import { getRootById, randomSpiritRoot } from './spiritRoot.js'
import { getTribulation, createTribulationState, calcRoundResult, calcTribulationReward } from './tribulation.js'
import { checkAchievements, calcAchievementBonuses } from './achievements.js'
import { INTERNAL_SKILLS, getInternalUpgradeCost, calcInternalBonuses } from './internalCultivation.js'
import { SECTS } from './sects.js'
import { getSpellById, calcSpellDamage } from './spells.js'
import { EQUIP_TEMPLATES, COMBAT_EQUIPS, QUALITIES, calcEquipStats, randomQuality } from './equipment.js'
import { CAVE_BUILDINGS, getBuildingUpgradeCost, getBuildingOutput } from './cave.js'
import { BODY_REALMS, getBodyUpgradeCost, getBodyBonuses } from './bodyCultivation.js'
import { TALISMANS, craftTalisman } from './talismans.js'
import { generateNpc, getRelationLevel, interactGift, interactChat, interactDuel, interactDualCultivate, interactBond, generateChild } from './npc.js'
import { BACKGROUNDS, TALENTS, FORTUNES, PLAYER_PERSONALITIES } from './characterCreation.js'
import { BREAKTHROUGH_PILLS, getBreakthroughPill, getCraftTime } from './breakthroughPills.js'

// 重新导出 saveGame
export { _saveGame as saveGame }

// 游戏状态
export const state = reactive({
  // 角色信息
  characterCreated: false,  // 是否已创建角色
  playerName: '',
  playerGender: 'male',
  gameStartTime: 0,         // 游戏创建时间戳
  backgroundId: 'farmer',
  talentId: 'normal',
  fortuneId: 'normal_f',
  personalityId: 'gentle',

  // 修炼
  realmIndex: 0,
  subLevelIndex: 0,
  exp: 0,
  expRequired: 100,

  // 资源
  spiritStones: 50,
  pills: 0,
  materials: 0,
  herbs: 0,             // 药草（突破丹材料）
  breakthroughPills: {}, // 突破丹库存 { pillId: count }

  // 乾坤袋
  inventoryBags: {},       // 乾坤袋库存 { bagId: count }
  storageBonusSlots: 0,    // 额外容量（通过使用乾坤袋获得）

  // 功法（学习制，可学多个，被动叠加）
  learnedTechniques: ['basic'],  // 已学功法ID列表

  // 灵根
  spiritRootId: null,

  // 内修
  internalLevels: {},     // { skillId: level }

  // 门派
  sectId: null,           // 当前门派
  contribution: 0,        // 门派贡献
  sectDailyTask: null,    // { startTime, duration, taskId }
  sectDailyDone: false,   // 今日是否完成

  // 法术
  learnedSpells: [],      // 已学法术ID列表

  // 装备
  equipment: {            // 穿戴法宝 { slotId: { templateId, quality } }
    weapon: null,
    helmet: null,
    armor: null,
    gloves: null,
    pants: null,
    boots: null,
  },
  combatEquips: [],       // 战斗法宝列表 [{ id, quality }]

  // 洞府
  caveBuildings: {        // 建筑等级
    meat: 0,
    wood: 0,
    herb: 0,
    ore: 0,
    spirit: 0,
  },
  spiritLiquid: 0,        // 灵液

  // 肉身
  bodyLevel: 0,

  // 符篆
  activeTalismans: [],    // 当前激活的符篆 [{ id, endTime }]

  // NPC
  npcs: [],               // 已认识的NPC列表
  children: [],           // 子嗣列表
  dualCultivateEndTime: 0, // 双修加速结束时间
  dualCultivateBonus: 0,   // 双修加速倍率
  lastDualTime: 0,         // 上次双修时间（用于冷却）

  // 战斗属性
  stats: {
    // 战斗属性
    attack: 10,
    defense: 5,
    hp: 100,
    maxHp: 100,
    speed: 0,
    critRate: 0.05,
    critDamage: 1.5,
    dodgeRate: 0.02,
    trueDamage: 0,
    trueDefense: 0,

    // 修炼属性
    cultivationSpeed: 0,
    breakthroughBonus: 0,
    resourceBonus: 0,
    comprehension: 50,
    spiritSense: 30,

    // 特殊属性
    luck: 10,
    charm: 10,
    reputation: 0,
    lifespan: 100,
    pillPoison: 0,

    // 六系法抗
    resistance: {
      metal: 0,
      wood: 0,
      water: 0,
      fire: 0,
      earth: 0,
      thunder: 0,
    },
  },

  // 炼丹
  alchemyLevel: 1,
  alchemyExp: 0,
  alchemyQueue: null,

  // 秘境
  dungeonLevel: 'forest',
  dungeonProgress: 0,
  dungeonActive: false,
  dungeonClears: 0,

  // 机缘事件
  eventCooldown: 0,
  currentEvent: null,

  // 渡劫
  tribulation: null,      // 当前渡劫状态
  tribulationCount: 0,

  // 历练
  adventureCount: 0,

  // 成就
  achievements: [],       // 已解锁的成就ID列表
  newAchievement: null,   // 新解锁的成就（弹窗用）

  // 统计
  totalExp: 0,
  totalStones: 0,
  breakthroughCount: 0,

  // 系统
  unlockedFeatures: [],
  lastSaveTime: 0,
  isOnline: true,
  offlineGain: null,
})

/**
 * 初始化游戏
 */
export function initGame() {
  const saved = loadGame()
  if (saved) {
    state.characterCreated = saved.characterCreated || false
    state.playerName = saved.playerName || ''
    state.playerGender = saved.playerGender || 'male'
    state.gameStartTime = saved.gameStartTime || Date.now()
    state.backgroundId = saved.backgroundId || 'farmer'
    state.talentId = saved.talentId || 'normal'
    state.fortuneId = saved.fortuneId || 'normal_f'
    state.personalityId = saved.personalityId || 'gentle'
    state.realmIndex = saved.realmIndex || 0
    state.subLevelIndex = saved.subLevelIndex || 0
    state.exp = saved.exp || 0
    state.spiritStones = saved.spiritStones || 50
    state.pills = saved.pills || 0
    state.materials = saved.materials || 0
    state.herbs = saved.herbs || 0
    state.breakthroughPills = saved.breakthroughPills || {}
    state.learnedTechniques = saved.learnedTechniques || ['basic']
    state.spiritRootId = saved.spiritRootId || null
    state.internalLevels = saved.internalLevels || {}
    state.sectId = saved.sectId || null
    state.contribution = saved.contribution || 0
    state.sectDailyTask = saved.sectDailyTask || null
    state.sectDailyDone = saved.sectDailyDone || false
    state.learnedSpells = saved.learnedSpells || []
    state.equipment = saved.equipment || { weapon: null, helmet: null, armor: null, gloves: null, pants: null, boots: null }
    state.combatEquips = saved.combatEquips || []
    state.caveBuildings = saved.caveBuildings || { meat: 0, wood: 0, herb: 0, ore: 0, spirit: 0 }
    state.spiritLiquid = saved.spiritLiquid || 0
    state.bodyLevel = saved.bodyLevel || 0
    state.activeTalismans = saved.activeTalismans || []
    // 加载属性
    if (saved.stats) {
      state.stats = { ...state.stats, ...saved.stats, resistance: { ...state.stats.resistance, ...(saved.stats.resistance || {}) } }
    }
    state.npcs = saved.npcs || []
    state.children = saved.children || []
    state.dualCultivateEndTime = saved.dualCultivateEndTime || 0
    state.dualCultivateBonus = saved.dualCultivateBonus || 0
    state.lastDualTime = saved.lastDualTime || 0
    state.inventoryBags = saved.inventoryBags || {}
    state.storageBonusSlots = saved.storageBonusSlots || 0
    state.alchemyLevel = saved.alchemyLevel || 1
    state.alchemyExp = saved.alchemyExp || 0
    state.dungeonLevel = saved.dungeonLevel || 'forest'
    state.dungeonProgress = saved.dungeonProgress || 0
    state.dungeonClears = saved.dungeonClears || 0
    state.eventCooldown = saved.eventCooldown || 0
    state.tribulationCount = saved.tribulationCount || 0
    state.adventureCount = saved.adventureCount || 0
    state.achievements = saved.achievements || []
    state.totalExp = saved.totalExp || 0
    state.totalStones = saved.totalStones || 0
    state.breakthroughCount = saved.breakthroughCount || 0
    state.unlockedFeatures = saved.unlockedFeatures || []
    state.lastSaveTime = saved.lastSaveTime || 0

    // 没有灵根就随机一个
    if (!state.spiritRootId) {
      const root = randomSpiritRoot()
      state.spiritRootId = root.id
    }

    // 离线收益
    if (state.lastSaveTime) {
      const speed = getCurrentSpeed()
      const gain = calcOfflineGain(state.lastSaveTime, speed)
      if (gain.offlineSeconds > 10) {
        state.exp += gain.offlineExp
        state.spiritStones += gain.offlineStones
        state.totalExp += gain.offlineExp
        state.totalStones += gain.offlineStones
        state.offlineGain = gain
      }
    }

    updateExpRequired()
    recalcStats()
    console.log('Game loaded')
  } else {
    // 新游戏 — 需要角色创建
    state.characterCreated = false
    console.log('New game - character creation needed')
  }
}

/**
 * 角色创建
 */
export function createCharacter(options) {
  state.characterCreated = true
  state.playerName = options.name
  state.playerGender = options.gender
  state.gameStartTime = Date.now()
  state.backgroundId = options.backgroundId
  state.talentId = options.talentId
  state.fortuneId = options.fortuneId
  state.personalityId = options.personalityId
  state.spiritRootId = options.rootId

  // 应用出身加成
  const bg = BACKGROUNDS.find(b => b.id === options.backgroundId)
  if (bg) {
    state.spiritStones = bg.startStones
    state.materials = bg.startMaterials
  }

  updateExpRequired()
  recalcStats()
  autoSave()
}

/**
 * 更新修为阈值
 */
export function updateExpRequired() {
  state.expRequired = getExpRequired(state.realmIndex, state.subLevelIndex)
}

/**
 * 获取所有加成汇总
 */
export function getAllBonuses() {
  const techBonuses = calcTechniqueBonuses(state.learnedTechniques || ['basic'])
  const root = getRootById(state.spiritRootId)
  const achievementBonus = calcAchievementBonuses(state.achievements)
  const internalBonus = calcInternalBonuses(state.internalLevels)
  const pillSpeed = state.pills > 0 ? Math.min(state.pills * 0.05, 1.0) : 0
  const caveBonus = getBuildingOutput('spirit', state.caveBuildings.spirit || 0)
  const bodyBonus = getBodyBonuses(state.bodyLevel || 0)

  // 角色属性加成
  const talent = TALENTS.find(t => t.id === state.talentId) || TALENTS[1]
  const fortune = FORTUNES.find(f => f.id === state.fortuneId) || FORTUNES[2]
  const personality = PLAYER_PERSONALITIES.find(p => p.id === state.personalityId) || PLAYER_PERSONALITIES[0]
  const background = BACKGROUNDS.find(b => b.id === state.backgroundId) || BACKGROUNDS[0]

  const talentSpeed = talent.speedBonus || 0
  const talentBreakthrough = talent.breakthroughBonus || 0
  const fortuneLuck = fortune.luckBonus || 0
  const personalitySpeed = personality.speedBonus || 0
  const backgroundHp = background.bonuses?.hp || 0
  const backgroundAttack = background.bonuses?.attack || 0
  const backgroundDefense = background.bonuses?.defense || 0
  const backgroundCrit = background.bonuses?.critRate || 0
  const backgroundDodge = background.bonuses?.dodgeRate || 0
  const backgroundExp = background.bonuses?.expBonus || 0
  const backgroundStone = background.bonuses?.stoneBonus || 0
  const backgroundSpeed = background.bonuses?.speedBonus || 0

  // 符篆加成
  let talismanSpeed = 0
  let talismanAttack = 0
  let talismanDefense = 0
  const now = Date.now()
  for (const t of state.activeTalismans) {
    if (now > t.endTime) continue
    const talisman = TALISMANS.find(ta => ta.id === t.id)
    if (!talisman) continue
    if (talisman.effect.type === 'speed') talismanSpeed += talisman.effect.value
    if (talisman.effect.type === 'attack') talismanAttack += talisman.effect.value
    if (talisman.effect.type === 'defense') talismanDefense += talisman.effect.value
  }

  return {
    speedBonus: (techBonuses.cultivationSpeed || 0) + (root.bonuses.speedBonus || 0) + (achievementBonus.speedBonus || 0) + pillSpeed + (internalBonus.cultivationSpeed || 0) + caveBonus + talismanSpeed + talentSpeed + personalitySpeed + backgroundSpeed,
    breakthroughBonus: (techBonuses.breakthroughBonus || 0) + (root.bonuses.breakthroughBonus || 0) + (achievementBonus.breakthroughBonus || 0) + talentBreakthrough,
    resourceBonus: (techBonuses.resourceBonus || 0) + (root.bonuses.resourceBonus || 0) + (achievementBonus.resourceBonus || 0) + (internalBonus.stoneBonus || 0) + backgroundStone,
    expBonus: (internalBonus.expBonus || 0) + backgroundExp,
    luckBonus: fortuneLuck,
    internalBonus,
    bodyBonus,
    talismanAttack,
    talismanDefense,
    dualCultivateBonus: (state.dualCultivateEndTime > Date.now()) ? state.dualCultivateBonus : 0,
    backgroundHp,
    backgroundAttack,
    backgroundDefense,
    backgroundCrit,
    backgroundDodge,
  }
}

/**
 * 获取当前境界显示名
 */
export function getCurrentRealmName() {
  return getRealmDisplayName(state.realmIndex, state.subLevelIndex)
}

/**
 * 获取当前修炼速度
 */
export function getCurrentSpeed() {
  const bonuses = getAllBonuses()
  const speed = getCultivationSpeed(state.realmIndex, { pillSpeed: bonuses.speedBonus })
  // 双修加成
  const dualBonus = bonuses.dualCultivateBonus || 0
  return Math.floor(speed * (1 + dualBonus))
}

/**
 * 获取进度百分比
 */
export function getExpProgress() {
  if (state.expRequired <= 0) return 0
  return Math.min(state.exp / state.expRequired, 1)
}

/**
 * 尝试突破
 */
export function attemptBreakthrough() {
  if (state.exp < state.expRequired) {
    return { success: false, reason: '修为不足' }
  }

  const realm = REALMS[state.realmIndex]
  if (!realm) return { success: false, reason: '已达巅峰' }

  // 检查突破丹
  const pillId = realm.breakthroughCost.pillId
  const pillCount = state.breakthroughPills[pillId] || 0

  if (pillCount <= 0) {
    return { success: false, reason: `需要突破丹：${getBreakthroughPill(pillId)?.name || '未知丹药'}` }
  }

  // 扣除突破丹
  state.breakthroughPills[pillId] = pillCount - 1

  // 计算成功率（含功法、灵根、成就加成）
  const bonuses = getAllBonuses()
  const baseChance = realm.breakthroughCost.pillChance
  const pillBonus = pillCount * realm.breakthroughCost.pillBonus
  const totalChance = Math.min(baseChance + pillBonus + bonuses.breakthroughBonus, 1.0)

  const roll = Math.random()
  if (roll < totalChance) {
    // 突破成功，清零修为
    state.exp = 0

    // 检查是否需要渡劫（大境界突破 + 不是炼气期）
    const isSubLevelFull = state.subLevelIndex >= realm.subLevels.length - 1
    if (isSubLevelFull && state.realmIndex >= 1) {
      const trib = getTribulation(state.realmIndex)
      if (trib) {
        state.tribulation = createTribulationState(trib, state.realmIndex)
        if (Math.random() < 0.5) {
          addNpc('tribulation')
        }
        return { success: true, needTribulation: true, tribulationName: trib.name }
      }
    }

    return doBreakthroughSuccess(realm)
  } else {
    // 突破失败，损失部分修为（不清零）
    const lossRate = 0.05 + state.realmIndex * 0.01
    const lostExp = Math.floor(state.exp * lossRate)
    state.exp = Math.max(0, state.exp - lostExp)

    return { success: false, reason: '突破失败，修为倒退', lostExp }
  }
}

/**
 * 执行突破成功（内部）
 */
function doBreakthroughSuccess(realm) {
  state.breakthroughCount++

  if (state.subLevelIndex < realm.subLevels.length - 1) {
    state.subLevelIndex++
  } else {
    if (state.realmIndex < REALMS.length - 1) {
      state.realmIndex++
      state.subLevelIndex = 0
      const newRealm = REALMS[state.realmIndex]
      if (newRealm.unlockFeature && !state.unlockedFeatures.includes(newRealm.unlockFeature)) {
        state.unlockedFeatures.push(newRealm.unlockFeature)
      }
    }
  }

  updateExpRequired()
  checkNewAchievements()

  return {
    success: true,
    realmName: getCurrentRealmName(),
    newFeature: realm.unlockFeature,
  }
}

/**
 * 渡劫 — 执行一轮
 */
export function tribulationRound() {
  if (!state.tribulation || !state.tribulation.isActive) return null

  const t = state.tribulation
  const now = Date.now()
  const reactionTime = now - t.roundStartTime
  const result = calcRoundResult(reactionTime, t.timePerRound, t.damagePerRound)

  t.hp = Math.max(0, t.hp - result.damage)
  if (result.isPerfect) t.perfectRounds++
  t.currentRound++

  if (t.hp <= 0) {
    // 渡劫失败
    t.isComplete = true
    t.isWin = false
    state.tribulation = null
    return { complete: true, win: false }
  }

  if (t.currentRound >= t.totalRounds) {
    // 渡劫成功
    t.isComplete = true
    t.isWin = true
    state.tribulationCount++

    const reward = calcTribulationReward(t, state.realmIndex)
    state.exp += reward.exp
    state.spiritStones += reward.stones
    state.totalExp += reward.exp
    state.totalStones += reward.stones

    const realm = REALMS[state.realmIndex]
    const result = doBreakthroughSuccess(realm)

    state.tribulation = null
    checkNewAchievements()

    return { complete: true, win: true, reward, breakthrough: result }
  }

  // 下一轮
  t.roundStartTime = Date.now()
  return { complete: false, result }
}

/**
 * 开始渡劫
 */
export function startTribulation() {
  if (!state.tribulation) return
  state.tribulation.isActive = true
  state.tribulation.currentRound = 0
  state.tribulation.hp = state.tribulation.maxHp
  state.tribulation.roundStartTime = Date.now()
}

/**
 * 学习功法
 */
/**
 * 学习功法（支持多种获取方式）
 * @param {string} techniqueId 功法ID
 * @param {string} method 获取方式：'stones' | 'materials' | 'contribution' | 'free'
 */
export function learnTechnique(techniqueId, method = 'stones') {
  const technique = TECHNIQUES.find(t => t.id === techniqueId)
  if (!technique) return { success: false, reason: '未知功法' }
  if ((state.learnedTechniques || []).includes(techniqueId)) return { success: false, reason: '已学会此功法' }

  const sources = technique.sources || {}

  switch (method) {
    case 'free':
      if (!sources.free) return { success: false, reason: '此功法无法免费学习' }
      break
    case 'stones':
      if (!sources.stones) return { success: false, reason: '此功法无法用灵石购买' }
      if (state.spiritStones < sources.stones) return { success: false, reason: `灵石不足，需要 ${formatNumber(sources.stones)}` }
      state.spiritStones -= sources.stones
      break
    case 'materials':
      if (!sources.materials) return { success: false, reason: '此功法无法用材料兑换' }
      if (state.materials < sources.materials) return { success: false, reason: `材料不足，需要 ${sources.materials}` }
      state.materials -= sources.materials
      break
    case 'contribution':
      if (!sources.contribution) return { success: false, reason: '此功法无法用贡献兑换' }
      if (state.contribution < sources.contribution) return { success: false, reason: `贡献不足，需要 ${sources.contribution}` }
      state.contribution -= sources.contribution
      break
    default:
      return { success: false, reason: '未知获取方式' }
  }

  if (!state.learnedTechniques) state.learnedTechniques = ['basic']
  state.learnedTechniques.push(techniqueId)
  return { success: true, technique }
}

// ==================== 门派每日任务 ====================

/**
 * 开始门派每日任务
 */
export function startSectDailyTask() {
  if (!state.sectId) return { success: false, reason: '未加入门派' }
  if (state.sectDailyDone) return { success: false, reason: '今日已完成' }
  if (state.sectDailyTask) return { success: false, reason: '任务进行中' }

  const sect = SECTS.find(s => s.id === state.sectId)
  if (!sect || !sect.dailyTask) return { success: false, reason: '门派异常' }

  state.sectDailyTask = {
    startTime: Date.now(),
    duration: sect.dailyTask.duration * 1000,
  }

  return { success: true, task: sect.dailyTask }
}

/**
 * 领取门派任务奖励
 */
export function claimSectDailyReward() {
  if (!state.sectDailyTask) return { success: false, reason: '没有进行中的任务' }

  const now = Date.now()
  if (now < state.sectDailyTask.startTime + state.sectDailyTask.duration) {
    return { success: false, reason: '任务尚未完成' }
  }

  const sect = SECTS.find(s => s.id === state.sectId)
  if (!sect || !sect.dailyTask) return { success: false, reason: '门派异常' }

  const task = sect.dailyTask
  const rankBonus = getSectRankBonus()

  state.contribution += Math.floor(task.contribution * (1 + rankBonus))
  state.spiritStones += Math.floor(task.stones * (1 + rankBonus))
  state.totalStones += Math.floor(task.stones * (1 + rankBonus))

  state.sectDailyTask = null
  state.sectDailyDone = true

  return {
    success: true,
    contribution: Math.floor(task.contribution * (1 + rankBonus)),
    stones: Math.floor(task.stones * (1 + rankBonus)),
  }
}

/**
 * 获取门派等级加成
 */
function getSectRankBonus() {
  if (!state.sectId) return 0
  const sect = SECTS.find(s => s.id === state.sectId)
  if (!sect) return 0
  let bonus = 0
  for (const rank of sect.ranks) {
    if (state.contribution >= rank.minContribution) {
      bonus = rank.bonus
    }
  }
  return bonus
}

// ==================== 突破丹炼制 ====================

// ==================== 乾坤袋系统 ====================

export function equipBag(bagId) {
  state.storageBagId = bagId
  return { success: true }
}

export function buyBag(bagId) {
  const { STORAGE_BAGS } = require('./inventory.js')
  const bag = STORAGE_BAGS.find(b => b.id === bagId)
  if (!bag) return { success: false, reason: '未知乾坤袋' }
  if (state.spiritStones < bag.price) return { success: false, reason: '灵石不足' }

  state.spiritStones -= bag.price
  state.storageBagId = bagId
  return { success: true, bag }
}

/**
 * 炼制突破丹
 */
export function craftBreakthroughPill(pillId) {
  const pill = getBreakthroughPill(pillId)
  if (!pill) return { success: false, reason: '未知丹药' }

  if (state.herbs < pill.herbCost) {
    return { success: false, reason: `药草不足，需要 ${pill.herbCost}` }
  }
  if (state.spiritStones < pill.stoneCost) {
    return { success: false, reason: `灵石不足，需要 ${formatNumber(pill.stoneCost)}` }
  }

  // 检查是否已有炼丹队列
  if (state.alchemyQueue) {
    return { success: false, reason: '炼丹队列已满' }
  }

  // 扣除材料
  state.herbs -= pill.herbCost
  state.spiritStones -= pill.stoneCost

  // 创建炼丹队列
  const craftTime = getCraftTime(pillId, state.alchemyLevel)
  state.alchemyQueue = {
    id: pillId,
    name: pill.name,
    startTime: Date.now(),
    duration: craftTime * 1000,
    pillCount: 1,
    expGain: Math.floor(pill.herbCost * 0.5),
    isBreakthroughPill: true,
  }

  return { success: true, pill, craftTime }
}

/**
 * 获取突破丹数量
 */
export function getBreakthroughPillCount(pillId) {
  return state.breakthroughPills[pillId] || 0
}

/**
 * 检查新成就
 */
function checkNewAchievements() {
  const newOnes = checkAchievements(state, state.achievements)
  if (newOnes.length > 0) {
    for (const a of newOnes) {
      state.achievements.push(a.id)
    }
    state.newAchievement = newOnes[0]
  }
}

/**
 * 关闭成就弹窗
 */
export function dismissAchievement() {
  state.newAchievement = null
}

/**
 * 获取游戏年份
 * 24小时现实时间 = 100年游戏时间
 */
export function getGameYear() {
  if (!state.gameStartTime) return 0
  const elapsed = Date.now() - state.gameStartTime
  const hours = elapsed / (1000 * 60 * 60)
  return Math.floor(hours * (100 / 24))
}

/**
 * 自动存档
 */
export function autoSave() {
  _saveGame(state)
}

/**
 * 格式化大数字
 */
export function formatNumber(n) {
  if (n === undefined || n === null) return '0'
  if (n >= 1e12) return (n / 1e12).toFixed(1) + '万亿'
  if (n >= 1e8) return (n / 1e8).toFixed(1) + '亿'
  if (n >= 1e4) return (n / 1e4).toFixed(1) + '万'
  return Math.floor(n).toString()
}

/**
 * 关闭离线收益弹窗
 */
export function dismissOfflineGain() {
  state.offlineGain = null
}

// ==================== 内修系统 ====================

export function upgradeInternal(skillId) {
  const skill = INTERNAL_SKILLS.find(s => s.id === skillId)
  if (!skill) return { success: false, reason: '未知技能' }
  if (state.realmIndex < skill.minRealm) return { success: false, reason: '境界不足' }

  const level = state.internalLevels[skillId] || 0
  if (level >= skill.maxLevel) return { success: false, reason: '已达最高等级' }

  const cost = getInternalUpgradeCost(skillId, level)
  if (state.exp < cost) return { success: false, reason: `修为不足，需要 ${formatNumber(cost)}` }

  state.exp -= cost
  state.internalLevels[skillId] = level + 1
  recalcStats()
  return { success: true, level: level + 1 }
}

// ==================== 门派系统 ====================

export function joinSect(sectId) {
  const sect = SECTS.find(s => s.id === sectId)
  if (!sect) return { success: false, reason: '未知门派' }
  if (state.realmIndex < sect.minRealm) return { success: false, reason: '境界不足' }
  if (state.contribution < sect.contributionCost) return { success: false, reason: '贡献不足' }

  state.contribution -= sect.contributionCost
  state.sectId = sectId

  // 加入门派时生成 2-3 个同门 NPC
  const count = 2 + Math.floor(Math.random() * 2)
  for (let i = 0; i < count; i++) {
    addNpc('sect')
  }

  return { success: true, sect }
}

export function learnSpell(spellId) {
  const spell = getSpellById(spellId)
  if (!spell) return { success: false, reason: '未知法术' }
  if (state.learnedSpells.includes(spellId)) return { success: false, reason: '已学会此法术' }
  if (state.spiritStones < spell.cost) return { success: false, reason: '灵石不足' }

  state.spiritStones -= spell.cost
  state.learnedSpells.push(spellId)
  return { success: true, spell }
}

// ==================== 装备系统 ====================

export function equipItem(templateId, quality) {
  const template = EQUIP_TEMPLATES.find(t => t.id === templateId)
  if (!template) return { success: false, reason: '未知装备' }

  state.equipment[template.slot] = { templateId, quality }
  recalcStats()
  return { success: true }
}

export function unequipItem(slotId) {
  state.equipment[slotId] = null
  recalcStats()
  return { success: true }
}

export function addCombatEquip(equipId) {
  const equip = COMBAT_EQUIPS.find(e => e.id === equipId)
  if (!equip) return { success: false, reason: '未知法宝' }
  if (state.spiritStones < equip.cost) return { success: false, reason: '灵石不足' }

  state.spiritStones -= equip.cost
  const quality = randomQuality()
  state.combatEquips.push({ id: equipId, quality })
  return { success: true, quality }
}

// ==================== 洞府系统 ====================

export function upgradeCaveBuilding(buildingId) {
  const level = state.caveBuildings[buildingId] || 0
  const cost = getBuildingUpgradeCost(buildingId, level)
  if (state.spiritStones < cost) return { success: false, reason: '灵石不足' }

  state.spiritStones -= cost
  state.caveBuildings[buildingId] = level + 1
  return { success: true, level: level + 1 }
}

// ==================== 肉身系统 ====================

export function upgradeBody() {
  if (state.bodyLevel >= BODY_REALMS.length) return { success: false, reason: '已达最高境界' }

  const cost = getBodyUpgradeCost(state.bodyLevel)
  if (state.spiritLiquid < cost) return { success: false, reason: `灵液不足，需要 ${cost}` }

  state.spiritLiquid -= cost
  state.bodyLevel++
  recalcStats()
  return { success: true, level: state.bodyLevel }
}

// ==================== 符篆系统 ====================

export function doCraftTalisman(talismanId) {
  const talisman = TALISMANS.find(t => t.id === talismanId)
  if (!talisman) return { success: false, reason: '未知符篆' }
  if (state.spiritStones < talisman.craftCost.stones) return { success: false, reason: '灵石不足' }
  if (state.materials < talisman.craftCost.materials) return { success: false, reason: '材料不足' }

  state.spiritStones -= talisman.craftCost.stones
  state.materials -= talisman.craftCost.materials

  const result = craftTalisman(talismanId)
  if (result.success) {
    state.activeTalismans.push({ id: talismanId, endTime: Date.now() + talisman.duration * 1000 })
  }
  return result
}

// ==================== 战斗属性重算 ====================

export function recalcStats() {
  const bonuses = getAllBonuses()
  const bodyBonus = bonuses.bodyBonus || { defense: 0, hp: 0 }

  // 基础属性（境界加成）
  let attack = 10 + state.realmIndex * 20
  let defense = 5 + state.realmIndex * 15
  let hp = 100 + state.realmIndex * 50
  let speed = 0
  let critRate = 0.05
  let critDamage = 1.5
  let dodgeRate = 0.02
  let trueDamage = 0
  let trueDefense = 0

  // 修炼属性
  let cultivationSpeed = 0
  let breakthroughBonus = 0
  let resourceBonus = 0
  let comprehension = 50
  let spiritSense = 30 + state.realmIndex * 10

  // 特殊属性
  let luck = 10
  let charm = 10
  let reputation = 0
  let lifespan = 100 + state.realmIndex * 50
  let pillPoison = 0

  // 六系法抗
  let resistance = { metal: 0, wood: 0, water: 0, fire: 0, earth: 0, thunder: 0 }

  // 角色属性加成（出身）
  attack += bonuses.backgroundAttack || 0
  defense += bonuses.backgroundDefense || 0
  hp += bonuses.backgroundHp || 0
  critRate += bonuses.backgroundCrit || 0
  dodgeRate += bonuses.backgroundDodge || 0

  // 内修加成
  attack += bonuses.internalBonus?.attack || 0
  defense += bonuses.internalBonus?.defense || 0
  hp += bonuses.internalBonus?.hp || 0
  critRate += bonuses.internalBonus?.critRate || 0
  dodgeRate += bonuses.internalBonus?.dodgeRate || 0
  cultivationSpeed += bonuses.internalBonus?.cultivationSpeed || 0

  // 肉身加成
  defense += bodyBonus.defense
  hp += bodyBonus.hp

  // 装备加成
  for (const [slotId, item] of Object.entries(state.equipment)) {
    if (!item) continue
    const template = EQUIP_TEMPLATES.find(t => t.id === item.templateId)
    if (!template) continue
    const stats = calcEquipStats(template, item.quality)
    if (template.mainStat === 'attack') attack += stats.mainStat
    if (template.mainStat === 'defense') defense += stats.mainStat
    if (template.mainStat === 'speed') speed += stats.mainStat
    if (stats.secondStat === 'attack') attack += stats.secondVal
    if (stats.secondStat === 'defense') defense += stats.secondVal
    if (stats.secondStat === 'hp') hp += stats.secondVal
    if (stats.secondStat === 'critRate') critRate += stats.secondVal
    if (stats.secondStat === 'dodgeRate') dodgeRate += stats.secondVal
  }

  // 功法加成
  const techBonuses = calcTechniqueBonuses(state.learnedTechniques || ['basic'])
  cultivationSpeed += techBonuses.speed || 0
  breakthroughBonus += techBonuses.breakthrough || 0
  resourceBonus += techBonuses.resource || 0
  attack += (techBonuses.attack || 0) * attack
  defense += (techBonuses.defense || 0) * defense
  hp += (techBonuses.hp || 0) * hp
  critRate += techBonuses.critRate || 0
  dodgeRate += techBonuses.dodgeRate || 0
  trueDamage += techBonuses.trueDamage || 0
  trueDefense += techBonuses.trueDefense || 0
  comprehension += techBonuses.comprehension || 0
  spiritSense += techBonuses.spiritSense || 0
  luck += techBonuses.luck || 0

  // 法抗加成（功法）
  if (techBonuses.resistance) {
    for (const key in techBonuses.resistance) {
      resistance[key] += techBonuses.resistance[key] || 0
    }
  }

  // 符篆加成
  attack += bonuses.talismanAttack || 0
  defense += bonuses.talismanDefense || 0

  // 更新状态
  state.stats.attack = Math.floor(attack)
  state.stats.defense = Math.floor(defense)
  state.stats.hp = Math.floor(hp)
  state.stats.maxHp = Math.floor(hp)
  state.stats.speed = Math.floor(speed)
  state.stats.critRate = Math.min(critRate, 0.5)
  state.stats.critDamage = critDamage
  state.stats.dodgeRate = Math.min(dodgeRate, 0.3)
  state.stats.trueDamage = Math.floor(trueDamage)
  state.stats.trueDefense = Math.floor(trueDefense)

  state.stats.cultivationSpeed = cultivationSpeed
  state.stats.breakthroughBonus = breakthroughBonus
  state.stats.resourceBonus = resourceBonus
  state.stats.comprehension = Math.floor(comprehension)
  state.stats.spiritSense = Math.floor(spiritSense)

  state.stats.luck = Math.floor(luck)
  state.stats.charm = Math.floor(charm)
  state.stats.reputation = Math.floor(reputation)
  state.stats.lifespan = Math.floor(lifespan)
  state.stats.pillPoison = Math.floor(pillPoison)

  state.stats.resistance = resistance
}

// ==================== NPC 系统 ====================

export function addNpc(source) {
  // 限制NPC数量上限
  if (state.npcs.length >= 100) return null
  const npc = generateNpc(state.realmIndex, source)
  state.npcs.push(npc)
  return npc
}

export function giftNpc(npcId, giftValue) {
  const npc = state.npcs.find(n => n.id === npcId)
  if (!npc) return { success: false, reason: '找不到此人' }
  if (state.spiritStones < giftValue) return { success: false, reason: '灵石不足' }
  state.spiritStones -= giftValue
  return interactGift(npc, Math.floor(giftValue / 100))
}

export function chatNpc(npcId) {
  const npc = state.npcs.find(n => n.id === npcId)
  if (!npc) return { success: false, reason: '找不到此人' }
  return interactChat(npc)
}

export function duelNpc(npcId) {
  const npc = state.npcs.find(n => n.id === npcId)
  if (!npc) return { success: false, reason: '找不到此人' }
  const result = interactDuel(npc, state.realmIndex)
  if (result.success && result.win) {
    state.exp += result.expGain
    state.totalExp += result.expGain
  }
  return result
}

export function dualCultivateNpc(npcId) {
  const npc = state.npcs.find(n => n.id === npcId)
  if (!npc) return { success: false, reason: '找不到此人' }
  const result = interactDualCultivate(npc)
  if (result.success) {
    state.dualCultivateEndTime = Date.now() + result.duration * 1000
    state.dualCultivateBonus = result.speedBonus
    state.lastDualTime = Date.now()
  }
  return result
}

export function bondNpc(npcId) {
  const npc = state.npcs.find(n => n.id === npcId)
  if (!npc) return { success: false, reason: '找不到此人' }
  return interactBond(npc)
}

export function checkPregnancy() {
  const now = Date.now()
  for (const npc of state.npcs) {
    if (npc.pregnant && npc.pregnantTime > 0) {
      const elapsed = now - npc.pregnantTime
      // 怀孕 5 分钟后生产
      if (elapsed >= 300000) {
        const child = generateChild(npc, state.realmIndex)
        state.children.push(child)
        npc.pregnant = false
        npc.pregnantTime = 0
        npc.childId = child.id
      }
    }
  }
}

export function getNpcById(npcId) {
  return state.npcs.find(n => n.id === npcId)
}
