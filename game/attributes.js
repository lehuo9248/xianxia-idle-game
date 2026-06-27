/**
 * 人物属性系统 — 参照想不想修真/凡人传说
 */

// 属性配置
export const ATTRIBUTE_CONFIG = {
  // 战斗属性
  attack: { name: '攻击', icon: '⚔️', category: 'combat', base: 10 },
  defense: { name: '防御', icon: '🛡️', category: 'combat', base: 5 },
  hp: { name: '血量', icon: '❤️', category: 'combat', base: 100 },
  speed: { name: '速度', icon: '💨', category: 'combat', base: 0 },
  critRate: { name: '暴击率', icon: '💥', category: 'combat', base: 0.05, format: 'percent' },
  critDamage: { name: '暴击倍数', icon: '💥', category: 'combat', base: 1.5, format: 'multiplier' },
  dodgeRate: { name: '闪避率', icon: '💨', category: 'combat', base: 0.02, format: 'percent' },
  trueDamage: { name: '真伤', icon: '⚔️', category: 'combat', base: 0 },
  trueDefense: { name: '真防', icon: '🛡️', category: 'combat', base: 0 },

  // 修炼属性
  cultivationSpeed: { name: '修炼速度', icon: '🌀', category: 'cultivation', base: 0, format: 'percent' },
  breakthroughBonus: { name: '突破概率', icon: '✨', category: 'cultivation', base: 0, format: 'percent' },
  resourceBonus: { name: '资源产出', icon: '💰', category: 'cultivation', base: 0, format: 'percent' },
  comprehension: { name: '悟性', icon: '📖', category: 'cultivation', base: 50 },
  spiritSense: { name: '神识', icon: '👁️', category: 'cultivation', base: 30 },

  // 特殊属性
  luck: { name: '幸运', icon: '🍀', category: 'special', base: 10 },
  charm: { name: '魅力', icon: '💋', category: 'special', base: 10 },
  reputation: { name: '声望', icon: '👑', category: 'special', base: 0 },
  lifespan: { name: '寿命', icon: '⏳', category: 'special', base: 100 },
  pillPoison: { name: '丹毒', icon: '☠️', category: 'special', base: 0 },
}

// 六系法抗配置
export const RESISTANCE_CONFIG = {
  metal: { name: '金系法抗', icon: '⚔️', color: '#ffd54f' },
  wood: { name: '木系法抗', icon: '🌿', color: '#66bb6a' },
  water: { name: '水系法抗', icon: '💧', color: '#4fc3f7' },
  fire: { name: '火系法抗', icon: '🔥', color: '#ef5350' },
  earth: { name: '土系法抗', icon: '🏔️', color: '#8d6e63' },
  thunder: { name: '雷系法抗', icon: '⚡', color: '#ce93d8' },
}

// 元素克制关系
export const ELEMENT_WEAKNESS = {
  metal: 'wood',    // 金克木
  wood: 'earth',    // 木克土
  earth: 'water',   // 土克水
  water: 'fire',    // 水克火
  fire: 'metal',    // 火克金
  thunder: null,    // 雷克全部（弱克）
}

/**
 * 计算元素克制倍率
 */
export function getElementMultiplier(attackElement, defenseElement) {
  if (attackElement === 'thunder') return 1.2 // 雷系攻击所有元素
  if (ELEMENT_WEAKNESS[attackElement] === defenseElement) return 1.5 // 克制
  if (ELEMENT_WEAKNESS[defenseElement] === attackElement) return 0.7 // 被克
  return 1.0 // 无克制
}

/**
 * 计算法术伤害
 */
export function calcSpellDamage(spell, targetResistance, targetElement) {
  const element = spell.element
  const resistance = targetResistance[element] || 0
  const multiplier = getElementMultiplier(element, targetElement)

  const baseDamage = spell.damage
  const afterResistance = baseDamage * (1 - resistance)
  const finalDamage = Math.floor(afterResistance * multiplier)

  return {
    baseDamage,
    resistance,
    multiplier,
    finalDamage: Math.max(1, finalDamage),
    isCrit: false,
  }
}

/**
 * 计算普通攻击伤害
 */
export function calcNormalDamage(attacker, defender) {
  const baseDamage = attacker.attack - defender.defense
  const trueDamage = attacker.trueDamage - defender.trueDefense
  const totalDamage = Math.max(1, baseDamage + trueDamage)

  // 暴击判定
  const isCrit = Math.random() < attacker.critRate
  const critMultiplier = isCrit ? attacker.critDamage : 1

  // 闪避判定
  const isDodge = Math.random() < defender.dodgeRate

  return {
    baseDamage,
    trueDamage,
    totalDamage: isDodge ? 0 : Math.floor(totalDamage * critMultiplier),
    isCrit,
    isDodge,
  }
}

/**
 * 格式化属性值
 */
export function formatAttributeValue(value, format) {
  switch (format) {
    case 'percent':
      return `${(value * 100).toFixed(0)}%`
    case 'multiplier':
      return `${value.toFixed(1)}x`
    default:
      return Math.floor(value).toString()
  }
}

/**
 * 计算属性加成（从各种来源汇总）
 */
export function calcAttributeBonuses(sources) {
  const bonuses = {}

  // 初始化所有属性为0
  for (const key in ATTRIBUTE_CONFIG) {
    bonuses[key] = 0
  }
  for (const key in RESISTANCE_CONFIG) {
    bonuses[`resistance_${key}`] = 0
  }

  // 汇总所有来源的加成
  for (const source of sources) {
    if (!source) continue
    for (const key in source) {
      if (key === 'resistance' && typeof source[key] === 'object') {
        for (const resKey in source[key]) {
          bonuses[`resistance_${resKey}`] += source[key][resKey] || 0
        }
      } else if (bonuses.hasOwnProperty(key)) {
        bonuses[key] += source[key] || 0
      }
    }
  }

  return bonuses
}
