/**
 * 历练系统 — 探索任务，获取稀有资源
 */

// 历练任务配置
export const ADVENTURES = [
  {
    id: 'forest_explore',
    name: '幽暗森林探索',
    desc: '深入幽暗森林，寻找灵草和灵石。',
    icon: '🌲',
    duration: 300,        // 5分钟
    minRealm: 0,
    rewards: {
      herbs: { min: 5, max: 20 },
      stones: { min: 100, max: 500 },
      materials: { min: 2, max: 8 },
    },
    risk: 0.1,            // 10% 概率遇险
    riskPenalty: { exp: -50 },
  },
  {
    id: 'cave_explore',
    name: '灵石矿脉探索',
    desc: '探索灵石矿脉，获取大量灵石。',
    icon: '⛏️',
    duration: 600,        // 10分钟
    minRealm: 1,
    rewards: {
      stones: { min: 500, max: 2000 },
      materials: { min: 5, max: 15 },
    },
    risk: 0.15,
    riskPenalty: { exp: -200 },
  },
  {
    id: 'ruins_explore',
    name: '上古遗迹探索',
    desc: '探索上古遗迹，寻找功法和法宝。',
    icon: '🏛️',
    duration: 900,        // 15分钟
    minRealm: 2,
    rewards: {
      herbs: { min: 20, max: 50 },
      stones: { min: 2000, max: 5000 },
      materials: { min: 10, max: 30 },
    },
    risk: 0.2,
    riskPenalty: { exp: -500 },
    rareDrop: { chance: 0.1, type: 'technique' },
  },
  {
    id: 'demon_realm',
    name: '魔域历练',
    desc: '进入魔域磨炼心志，获取魔气精华。',
    icon: '👹',
    duration: 1200,       // 20分钟
    minRealm: 3,
    rewards: {
      herbs: { min: 50, max: 100 },
      stones: { min: 10000, max: 30000 },
      materials: { min: 20, max: 50 },
    },
    risk: 0.25,
    riskPenalty: { exp: -1000 },
    rareDrop: { chance: 0.15, type: 'pill' },
  },
  {
    id: 'celestial_trial',
    name: '天界试炼',
    desc: '接受天界试炼，获取仙界资源。',
    icon: '☁️',
    duration: 1800,       // 30分钟
    minRealm: 4,
    rewards: {
      herbs: { min: 100, max: 300 },
      stones: { min: 50000, max: 150000 },
      materials: { min: 50, max: 100 },
    },
    risk: 0.3,
    riskPenalty: { exp: -3000 },
    rareDrop: { chance: 0.2, type: 'equipment' },
  },
]

// 历练状态
export function createAdventureState(adventureId) {
  const adventure = ADVENTURES.find(a => a.id === adventureId)
  if (!adventure) return null

  return {
    adventureId,
    startTime: Date.now(),
    duration: adventure.duration * 1000,
    isComplete: false,
    rewards: null,
    riskTriggered: false,
  }
}

/**
 * 计算历练结果
 */
export function calcAdventureResult(adventure, realmIndex, luckBonus = 0) {
  const rewards = {}

  // 基础奖励
  for (const [key, range] of Object.entries(adventure.rewards)) {
    const bonus = 1 + realmIndex * 0.1 + luckBonus
    rewards[key] = Math.floor((range.min + Math.random() * (range.max - range.min)) * bonus)
  }

  // 风险判定
  const riskRoll = Math.random()
  const riskTriggered = riskRoll < adventure.risk

  if (riskTriggered) {
    // 遇险，减少部分奖励
    for (const key in rewards) {
      rewards[key] = Math.floor(rewards[key] * 0.5)
    }
  }

  // 稀有掉落
  let rareDrop = null
  if (adventure.rareDrop) {
    const rareRoll = Math.random()
    if (rareRoll < adventure.rareDrop.chance * (1 + luckBonus)) {
      rareDrop = adventure.rareDrop.type
    }
  }

  return {
    rewards,
    riskTriggered,
    rareDrop,
    riskPenalty: riskTriggered ? adventure.riskPenalty : null,
  }
}

/**
 * 获取可用历练
 */
export function getAvailableAdventures(realmIndex) {
  return ADVENTURES.filter(a => realmIndex >= a.minRealm)
}
