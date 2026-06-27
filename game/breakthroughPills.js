/**
 * 突破丹系统 — 药草+灵石炼制
 */

// 药草资源
export const HERB = {
  id: 'herb',
  name: '药草',
  icon: '🌿',
  desc: '炼制突破丹的主要材料',
}

// 突破丹配方
export const BREAKTHROUGH_PILLS = [
  { id: 'pill_lianqi', name: '聚气丹', desc: '炼气期突破丹', herbCost: 3, stoneCost: 50, craftTime: 15, pillBonus: 0.05, maxPills: 10, minRealm: 0 },
  { id: 'pill_zhuji', name: '筑基丹', desc: '筑基期突破丹', herbCost: 8, stoneCost: 200, craftTime: 60, pillBonus: 0.06, maxPills: 10, minRealm: 1 },
  { id: 'pill_jindan', name: '金丹', desc: '金丹期突破丹', herbCost: 15, stoneCost: 500, craftTime: 180, pillBonus: 0.07, maxPills: 10, minRealm: 2 },
  { id: 'pill_yuanying', name: '元婴丹', desc: '元婴期突破丹', herbCost: 25, stoneCost: 2000, craftTime: 300, pillBonus: 0.05, maxPills: 15, minRealm: 3 },
  { id: 'pill_chuchao', name: '出窍丹', desc: '出窍期突破丹', herbCost: 40, stoneCost: 8000, craftTime: 600, pillBonus: 0.04, maxPills: 20, minRealm: 4 },
  { id: 'pill_fenshen', name: '分神丹', desc: '分神期突破丹', herbCost: 60, stoneCost: 30000, craftTime: 900, pillBonus: 0.03, maxPills: 28, minRealm: 5 },
  { id: 'pill_heti', name: '合体丹', desc: '合体期突破丹', herbCost: 100, stoneCost: 100000, craftTime: 1800, pillBonus: 0.02, maxPills: 44, minRealm: 6 },
  { id: 'pill_dongxu', name: '洞虚丹', desc: '洞虚期突破丹', herbCost: 150, stoneCost: 500000, craftTime: 3600, pillBonus: 0.02, maxPills: 45, minRealm: 7 },
  { id: 'pill_dacheng', name: '大乘丹', desc: '大乘期突破丹', herbCost: 200, stoneCost: 2000000, craftTime: 7200, pillBonus: 0.02, maxPills: 46, minRealm: 8 },
  { id: 'pill_dongzhen', name: '洞真丹', desc: '洞真期突破丹', herbCost: 300, stoneCost: 10000000, craftTime: 14400, pillBonus: 0.01, maxPills: 95, minRealm: 9 },
  { id: 'pill_sanxian', name: '散仙丹', desc: '散仙期突破丹', herbCost: 400, stoneCost: 50000000, craftTime: 21600, pillBonus: 0.01, maxPills: 92, minRealm: 10 },
  { id: 'pill_youxian', name: '游仙丹', desc: '游仙期突破丹', herbCost: 500, stoneCost: 200000000, craftTime: 28800, pillBonus: 0.01, maxPills: 94, minRealm: 11 },
  { id: 'pill_dixian', name: '地仙丹', desc: '地仙期突破丹', herbCost: 600, stoneCost: 1000000000, craftTime: 43200, pillBonus: 0.01, maxPills: 95, minRealm: 12 },
  { id: 'pill_tianxian', name: '天仙丹', desc: '天仙期突破丹', herbCost: 800, stoneCost: 5000000000, craftTime: 57600, pillBonus: 0.01, maxPills: 96, minRealm: 13 },
  { id: 'pill_jinxian', name: '金仙丹', desc: '金仙期突破丹', herbCost: 1000, stoneCost: 25000000000, craftTime: 72000, pillBonus: 0.01, maxPills: 97, minRealm: 14 },
  { id: 'pill_daluo', name: '大罗丹', desc: '大罗金仙期突破丹', herbCost: 1200, stoneCost: 100000000000, craftTime: 86400, pillBonus: 0.01, maxPills: 97, minRealm: 15 },
  { id: 'pill_xuanxian', name: '玄仙丹', desc: '玄仙期突破丹', herbCost: 1500, stoneCost: 500000000000, craftTime: 108000, pillBonus: 0.01, maxPills: 98, minRealm: 16 },
  { id: 'pill_xianjun', name: '仙君丹', desc: '仙君期突破丹', herbCost: 2000, stoneCost: 2000000000000, craftTime: 129600, pillBonus: 0.01, maxPills: 98, minRealm: 17 },
  { id: 'pill_xianzun', name: '仙尊丹', desc: '仙尊期突破丹', herbCost: 2500, stoneCost: 10000000000000, craftTime: 172800, pillBonus: 0.01, maxPills: 98, minRealm: 18 },
  { id: 'pill_zhundi', name: '准帝丹', desc: '准帝仙期突破丹', herbCost: 3000, stoneCost: 50000000000000, craftTime: 216000, pillBonus: 0.01, maxPills: 97, minRealm: 19 },
  { id: 'pill_dixian_d', name: '帝仙丹', desc: '帝仙期突破丹', herbCost: 4000, stoneCost: 250000000000000, craftTime: 259200, pillBonus: 0.01, maxPills: 98, minRealm: 20 },
  { id: 'pill_zhunsheng', name: '准圣丹', desc: '准圣期突破丹', herbCost: 5000, stoneCost: 1000000000000000, craftTime: 302400, pillBonus: 0.01, maxPills: 98, minRealm: 21 },
  { id: 'pill_shengren', name: '圣人丹', desc: '圣人期突破丹', herbCost: 6000, stoneCost: 5000000000000000, craftTime: 345600, pillBonus: 0.01, maxPills: 99, minRealm: 22 },
]

/**
 * 获取突破丹配方
 */
export function getBreakthroughPill(pillId) {
  return BREAKTHROUGH_PILLS.find(p => p.id === pillId)
}

/**
 * 获取可用的突破丹配方（基于境界）
 */
export function getAvailablePills(realmIndex) {
  return BREAKTHROUGH_PILLS.filter(p => realmIndex >= p.minRealm)
}

/**
 * 计算炼制时间（秒）
 */
export function getCraftTime(pillId, alchemyLevel = 1) {
  const pill = getBreakthroughPill(pillId)
  if (!pill) return 0
  // 炼丹等级越高，炼制时间越短（最多减少50%）
  const reduction = Math.min(0.5, alchemyLevel * 0.02)
  return Math.floor(pill.craftTime * (1 - reduction))
}
