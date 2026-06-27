/**
 * 修仙境界配置 — 凡人流体系（23个大境界，每境界10小级）
 */

export const REALMS = [
  // ==================== 凡界 ====================
  {
    id: 'lianqi',
    name: '炼气期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 3,
    breakthroughCost: {
      pillId: 'pill_lianqi',
      pillChance: 0.50,
      pillBonus: 0.05,
      maxPills: 10,
    },
    unlockFeature: null,
  },
  {
    id: 'zhuji',
    name: '筑基期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 6,
    breakthroughCost: {
      pillId: 'pill_zhuji',
      pillChance: 0.40,
      pillBonus: 0.06,
      maxPills: 10,
    },
    unlockFeature: 'alchemy',
  },
  {
    id: 'jindan',
    name: '金丹期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 12,
    breakthroughCost: {
      pillId: 'pill_jindan',
      pillChance: 0.30,
      pillBonus: 0.07,
      maxPills: 10,
    },
    unlockFeature: 'dungeon',
  },
  {
    id: 'yuanying',
    name: '元婴期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 25,
    breakthroughCost: {
      pillId: 'pill_yuanying',
      pillChance: 0.25,
      pillBonus: 0.05,
      maxPills: 15,
    },
    unlockFeature: 'events',
  },
  {
    id: 'chuchao',
    name: '出窍期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 50,
    breakthroughCost: {
      pillId: 'pill_chuchao',
      pillChance: 0.20,
      pillBonus: 0.04,
      maxPills: 20,
    },
    unlockFeature: null,
  },
  {
    id: 'fenshen',
    name: '分神期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 100,
    breakthroughCost: {
      pillId: 'pill_fenshen',
      pillChance: 0.15,
      pillBonus: 0.03,
      maxPills: 28,
    },
    unlockFeature: null,
  },
  {
    id: 'heti',
    name: '合体期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 200,
    breakthroughCost: {
      pillId: 'pill_heti',
      pillChance: 0.12,
      pillBonus: 0.02,
      maxPills: 44,
    },
    unlockFeature: null,
  },
  {
    id: 'dongxu',
    name: '洞虚期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 400,
    breakthroughCost: {
      pillId: 'pill_dongxu',
      pillChance: 0.10,
      pillBonus: 0.02,
      maxPills: 45,
    },
    unlockFeature: null,
  },
  {
    id: 'dacheng',
    name: '大乘期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 800,
    breakthroughCost: {
      pillId: 'pill_dacheng',
      pillChance: 0.08,
      pillBonus: 0.02,
      maxPills: 46,
    },
    unlockFeature: null,
  },
  {
    id: 'dongzhen',
    name: '洞真期',
    world: '凡界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 1600,
    breakthroughCost: {
      pillId: 'pill_dongzhen',
      pillChance: 0.05,
      pillBonus: 0.01,
      maxPills: 95,
    },
    unlockFeature: null,
  },

  // ==================== 仙界 ====================
  {
    id: 'sanxian',
    name: '散仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 3000,
    breakthroughCost: {
      pillId: 'pill_sanxian',
      pillChance: 0.08,
      pillBonus: 0.01,
      maxPills: 92,
    },
    unlockFeature: null,
  },
  {
    id: 'youxian',
    name: '游仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 6000,
    breakthroughCost: {
      pillId: 'pill_youxian',
      pillChance: 0.06,
      pillBonus: 0.01,
      maxPills: 94,
    },
    unlockFeature: null,
  },
  {
    id: 'dixian',
    name: '地仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 12000,
    breakthroughCost: {
      pillId: 'pill_dixian',
      pillChance: 0.05,
      pillBonus: 0.01,
      maxPills: 95,
    },
    unlockFeature: null,
  },
  {
    id: 'tianxian',
    name: '天仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 25000,
    breakthroughCost: {
      pillId: 'pill_tianxian',
      pillChance: 0.04,
      pillBonus: 0.01,
      maxPills: 96,
    },
    unlockFeature: null,
  },
  {
    id: 'jinxian',
    name: '金仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 50000,
    breakthroughCost: {
      pillId: 'pill_jinxian',
      pillChance: 0.03,
      pillBonus: 0.01,
      maxPills: 97,
    },
    unlockFeature: null,
  },
  {
    id: 'daluojinxian',
    name: '大罗金仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 100000,
    breakthroughCost: {
      pillId: 'pill_daluo',
      pillChance: 0.03,
      pillBonus: 0.01,
      maxPills: 97,
    },
    unlockFeature: null,
  },
  {
    id: 'xuanxian',
    name: '玄仙期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 200000,
    breakthroughCost: {
      pillId: 'pill_xuanxian',
      pillChance: 0.02,
      pillBonus: 0.01,
      maxPills: 98,
    },
    unlockFeature: null,
  },
  {
    id: 'xianjun',
    name: '仙君期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 400000,
    breakthroughCost: {
      pillId: 'pill_xianjun',
      pillChance: 0.02,
      pillBonus: 0.01,
      maxPills: 98,
    },
    unlockFeature: null,
  },
  {
    id: 'xianzun',
    name: '仙尊期',
    world: '仙界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 800000,
    breakthroughCost: {
      pillId: 'pill_xianzun',
      pillChance: 0.02,
      pillBonus: 0.01,
      maxPills: 98,
    },
    unlockFeature: null,
  },

  // ==================== 帝圣界 ====================
  {
    id: 'zhundixian',
    name: '准帝仙期',
    world: '帝圣界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 1600000,
    breakthroughCost: {
      pillId: 'pill_zhundi',
      pillChance: 0.03,
      pillBonus: 0.01,
      maxPills: 97,
    },
    unlockFeature: null,
  },
  {
    id: 'dixian2',
    name: '帝仙期',
    world: '帝圣界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 3200000,
    breakthroughCost: {
      pillId: 'pill_dixian_d',
      pillChance: 0.02,
      pillBonus: 0.01,
      maxPills: 98,
    },
    unlockFeature: null,
  },
  {
    id: 'zhunsheng',
    name: '准圣期',
    world: '帝圣界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 6400000,
    breakthroughCost: {
      pillId: 'pill_zhunsheng',
      pillChance: 0.02,
      pillBonus: 0.01,
      maxPills: 98,
    },
    unlockFeature: null,
  },
  {
    id: 'shengren',
    name: '圣人期',
    world: '帝圣界',
    subLevels: ['一层', '二层', '三层', '四层', '五层', '六层', '七层', '八层', '九层', '十层'],
    baseSpeed: 12800000,
    breakthroughCost: {
      pillId: 'pill_shengren',
      pillChance: 0.01,
      pillBonus: 0.01,
      maxPills: 99,
    },
    unlockFeature: null,
  },
]

/**
 * 修为阈值计算（指数级增长，平衡版）
 * EXP = 200 × (境界索引×5 + 1)^2.2 × (小境界+1) × 5
 *
 * 目标时间（无加成）：
 *   炼气一层: ~3分钟    炼气十层: ~30分钟
 *   筑基一层: ~30分钟   筑基十层: ~5小时
 *   金丹一层: ~1小时    金丹十层: ~10小时
 *   元婴一层: ~2小时    元婴十层: ~20小时
 *   出窍+: 逐步增加到天级
 */
export function getExpRequired(realmIndex, subLevelIndex) {
  const base = 200
  const realmMult = Math.pow(realmIndex * 5 + 1, 2.2)
  const subMult = subLevelIndex + 1
  return Math.floor(base * realmMult * subMult * 5)
}

/**
 * 获取当前境界的完整显示名
 */
export function getRealmDisplayName(realmIndex, subLevelIndex) {
  const realm = REALMS[realmIndex]
  if (!realm) return '已飞升'
  return `${realm.name} · ${realm.subLevels[subLevelIndex] || ''}`
}

/**
 * 获取修炼速度（修为/秒）
 */
export function getCultivationSpeed(realmIndex, bonuses = {}) {
  const realm = REALMS[realmIndex]
  if (!realm) return 0
  let speed = realm.baseSpeed
  if (bonuses.pillSpeed) {
    speed *= (1 + bonuses.pillSpeed)
  }
  return Math.floor(speed)
}

/**
 * 获取突破成功率
 */
export function getBreakthroughChance(realmIndex, pillCount = 0) {
  const realm = REALMS[realmIndex]
  if (!realm) return 0
  const base = realm.breakthroughCost.pillChance
  const bonus = pillCount * realm.breakthroughCost.pillBonus
  return Math.min(base + bonus, 1.0)
}

/**
 * 获取突破所需突破丹ID
 */
export function getBreakthroughPillId(realmIndex) {
  const realm = REALMS[realmIndex]
  if (!realm) return null
  return realm.breakthroughCost.pillId
}

/**
 * 获取突破所需突破丹数量上限
 */
export function getBreakthroughMaxPills(realmIndex) {
  const realm = REALMS[realmIndex]
  if (!realm) return 0
  return realm.breakthroughCost.maxPills
}
