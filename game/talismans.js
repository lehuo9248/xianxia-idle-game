/**
 * 符篆系统 — 制符 + 临时buff
 */

export const TALISMANS = [
  {
    id: 'gathering',
    name: '聚灵符',
    desc: '临时提升修炼速度',
    icon: '🌀',
    effect: { type: 'speed', value: 0.5 },  // +50%修炼速度
    duration: 1800,  // 30分钟
    craftCost: { stones: 200, materials: 10 },
    successRate: 0.8,
    minRealm: 0,
  },
  {
    id: 'attack_talisman',
    name: '乾天符',
    desc: '临时提升攻击',
    icon: '⚔️',
    effect: { type: 'attack', value: 50 },
    duration: 900,   // 15分钟
    craftCost: { stones: 500, materials: 20 },
    successRate: 0.5,
    minRealm: 1,
  },
  {
    id: 'defense_talisman',
    name: '坤地符',
    desc: '临时提升防御',
    icon: '🛡️',
    effect: { type: 'defense', value: 50 },
    duration: 900,
    craftCost: { stones: 500, materials: 20 },
    successRate: 0.5,
    minRealm: 1,
  },
  {
    id: 'hp_talisman',
    name: '子午符',
    desc: '临时提升生命上限',
    icon: '❤️',
    effect: { type: 'hp', value: 200 },
    duration: 900,
    craftCost: { stones: 400, materials: 15 },
    successRate: 0.6,
    minRealm: 1,
  },
  {
    id: 'crit_talisman',
    name: '金光符',
    desc: '临时提升暴击率',
    icon: '💥',
    effect: { type: 'critRate', value: 0.1 },
    duration: 600,   // 10分钟
    craftCost: { stones: 800, materials: 30 },
    successRate: 0.35,
    minRealm: 2,
  },
  {
    id: 'dodge_talisman',
    name: '解退符',
    desc: '临时提升闪避率',
    icon: '💨',
    effect: { type: 'dodgeRate', value: 0.1 },
    duration: 600,
    craftCost: { stones: 800, materials: 30 },
    successRate: 0.35,
    minRealm: 2,
  },
]

/**
 * 获取可用符篆
 */
export function getAvailableTalismans(realmIndex) {
  return TALISMANS.filter(t => realmIndex >= t.minRealm)
}

/**
 * 尝试制符
 */
export function craftTalisman(talismanId) {
  const talisman = TALISMANS.find(t => t.id === talismanId)
  if (!talisman) return { success: false, reason: '未知符篆' }
  const roll = Math.random()
  return { success: roll < talisman.successRate, talisman }
}
