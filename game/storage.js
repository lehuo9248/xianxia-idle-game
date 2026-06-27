/**
 * 存档系统 — localStorage 读写
 */

const SAVE_KEY = 'xianxia_idle_save'

export function saveGame(state) {
  try {
    const data = {
      // 角色信息
      characterCreated: state.characterCreated,
      playerName: state.playerName,
      playerGender: state.playerGender,
      gameStartTime: state.gameStartTime || 0,
      backgroundId: state.backgroundId,
      talentId: state.talentId,
      fortuneId: state.fortuneId,
      personalityId: state.personalityId,
      realmIndex: state.realmIndex,
      subLevelIndex: state.subLevelIndex,
      exp: state.exp,
      spiritStones: state.spiritStones,
      pills: state.pills,
      materials: state.materials,
      herbs: state.herbs || 0,
      breakthroughPills: { ...(state.breakthroughPills || {}) },
      inventoryBags: { ...(state.inventoryBags || {}) },
      storageBonusSlots: state.storageBonusSlots || 0,
      // 功法
      learnedTechniques: [...(state.learnedTechniques || ['basic'])],
      // 灵根
      spiritRootId: state.spiritRootId,
      // 炼丹
      alchemyLevel: state.alchemyLevel,
      alchemyExp: state.alchemyExp,
      // 秘境
      dungeonLevel: state.dungeonLevel,
      dungeonProgress: state.dungeonProgress,
      dungeonClears: state.dungeonClears,
      // 机缘事件
      eventCooldown: state.eventCooldown,
      // 渡劫
      tribulationCount: state.tribulationCount,
      // 成就
      achievements: [...state.achievements],
      // 内修
      internalLevels: { ...state.internalLevels },
      // 门派
      sectId: state.sectId,
      contribution: state.contribution,
      sectDailyTask: state.sectDailyTask,
      sectDailyDone: state.sectDailyDone,
      // 法术
      learnedSpells: [...state.learnedSpells],
      // 装备
      equipment: { ...state.equipment },
      combatEquips: [...state.combatEquips],
      // 洞府
      caveBuildings: { ...state.caveBuildings },
      spiritLiquid: state.spiritLiquid,
      // 肉身
      bodyLevel: state.bodyLevel,
      // 符篆
      activeTalismans: [...state.activeTalismans],
      // 属性
      stats: { ...state.stats, resistance: { ...state.stats.resistance } },
      // NPC
      npcs: state.npcs.map(n => ({ ...n })),
      children: [...state.children],
      dualCultivateEndTime: state.dualCultivateEndTime,
      dualCultivateBonus: state.dualCultivateBonus,
      lastDualTime: state.lastDualTime || 0,
      // 统计
      totalExp: state.totalExp,
      totalStones: state.totalStones,
      breakthroughCount: state.breakthroughCount,
      adventureCount: state.adventureCount || 0,
      // 时间戳
      lastSaveTime: Date.now(),
      // 已解锁功能
      unlockedFeatures: [...state.unlockedFeatures],
    }
    localStorage.setItem(SAVE_KEY, JSON.stringify(data))
    return true
  } catch (e) {
    console.error('Save failed:', e)
    return false
  }
}

export function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch (e) {
    console.error('Load failed:', e)
    return null
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY)
    return true
  } catch (e) {
    return false
  }
}

/**
 * 计算离线收益
 * @param {number} lastSaveTime 上次存档时间戳
 * @param {number} speed 每秒修为产出
 * @returns {{ offlineExp: number, offlineStones: number, offlineSeconds: number }}
 */
export function calcOfflineGain(lastSaveTime, speed) {
  if (!lastSaveTime) return { offlineExp: 0, offlineStones: 0, offlineSeconds: 0 }
  const now = Date.now()
  const elapsed = Math.floor((now - lastSaveTime) / 1000)
  if (elapsed <= 0) return { offlineExp: 0, offlineStones: 0, offlineSeconds: 0 }

  // 离线最多累积24小时
  const maxOffline = 24 * 60 * 60
  const effectiveSeconds = Math.min(elapsed, maxOffline)

  // 离线效率为在线的70%
  const offlineEfficiency = 0.7
  const offlineExp = Math.floor(speed * effectiveSeconds * offlineEfficiency)
  // 灵石 = 修为的10%
  const offlineStones = Math.floor(offlineExp * 0.1)

  return { offlineExp, offlineStones, offlineSeconds: effectiveSeconds }
}
