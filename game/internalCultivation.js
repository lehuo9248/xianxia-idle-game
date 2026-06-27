/**
 * 内修系统 — 消耗修为提升属性，与境界突破形成抉择
 */

export const INTERNAL_SKILLS = [
  {
    id: 'attack',
    name: '攻伐诀',
    desc: '提升攻击属性',
    icon: '⚔️',
    stat: 'attack',
    maxLevel: 100,
    baseCost: 50,      // 每级消耗修为基数
    costScale: 1.15,    // 每级消耗增长系数
    baseBonus: 5,       // 每级增加的属性
    bonusScale: 1.1,    // 每级属性增长系数
    minRealm: 0,
  },
  {
    id: 'defense',
    name: '金钟罩',
    desc: '提升防御属性',
    icon: '🛡️',
    stat: 'defense',
    maxLevel: 100,
    baseCost: 50,
    costScale: 1.15,
    baseBonus: 5,
    bonusScale: 1.1,
    minRealm: 0,
  },
  {
    id: 'hp',
    name: '长生诀',
    desc: '提升生命上限',
    icon: '❤️',
    stat: 'hp',
    maxLevel: 100,
    baseCost: 60,
    costScale: 1.12,
    baseBonus: 20,
    bonusScale: 1.1,
    minRealm: 0,
  },
  {
    id: 'cultivation_speed',
    name: '聚气术',
    desc: '提升修炼速度',
    icon: '🌀',
    stat: 'cultivationSpeed',
    maxLevel: 50,
    baseCost: 100,
    costScale: 1.2,
    baseBonus: 0.02,    // 每级+2%修炼速度
    bonusScale: 1.0,
    minRealm: 0,
  },
  {
    id: 'crit',
    name: '破灭诀',
    desc: '提升暴击率',
    icon: '💥',
    stat: 'critRate',
    maxLevel: 30,
    baseCost: 200,
    costScale: 1.25,
    baseBonus: 0.01,    // 每级+1%暴击
    bonusScale: 1.0,
    minRealm: 1,        // 筑基期解锁
  },
  {
    id: 'dodge',
    name: '逍遥游',
    desc: '提升闪避率',
    icon: '💨',
    stat: 'dodgeRate',
    maxLevel: 30,
    baseCost: 200,
    costScale: 1.25,
    baseBonus: 0.01,
    bonusScale: 1.0,
    minRealm: 1,
  },
  {
    id: 'exp_bonus',
    name: '悟道经',
    desc: '提升修为获取效率',
    icon: '📖',
    stat: 'expBonus',
    maxLevel: 50,
    baseCost: 300,
    costScale: 1.18,
    baseBonus: 0.03,    // 每级+3%修为获取
    bonusScale: 1.0,
    minRealm: 2,        // 结丹期解锁
  },
  {
    id: 'stone_bonus',
    name: '聚宝诀',
    desc: '提升灵石获取效率',
    icon: '💰',
    stat: 'stoneBonus',
    maxLevel: 30,
    baseCost: 500,
    costScale: 1.2,
    baseBonus: 0.03,
    bonusScale: 1.0,
    minRealm: 2,
  },
]

/**
 * 计算内修升级消耗的修为
 */
export function getInternalUpgradeCost(skillId, currentLevel) {
  const skill = INTERNAL_SKILLS.find(s => s.id === skillId)
  if (!skill) return 0
  return Math.floor(skill.baseCost * Math.pow(skill.costScale, currentLevel))
}

/**
 * 计算内修提供的总属性加成
 */
export function getInternalBonus(skillId, level) {
  const skill = INTERNAL_SKILLS.find(s => s.id === skillId)
  if (!skill) return 0
  if (skill.bonusScale === 1.0) {
    return skill.baseBonus * level
  }
  let total = 0
  for (let i = 0; i < level; i++) {
    total += skill.baseBonus * Math.pow(skill.bonusScale, i)
  }
  return total
}

/**
 * 获取所有内修属性加成汇总
 */
export function calcInternalBonuses(internalLevels) {
  const bonuses = {
    attack: 0,
    defense: 0,
    hp: 0,
    cultivationSpeed: 0,
    critRate: 0,
    dodgeRate: 0,
    expBonus: 0,
    stoneBonus: 0,
  }

  for (const skill of INTERNAL_SKILLS) {
    const level = internalLevels[skill.id] || 0
    if (level > 0) {
      bonuses[skill.stat] += getInternalBonus(skill.id, level)
    }
  }

  return bonuses
}
