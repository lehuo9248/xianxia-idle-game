/**
 * 渡劫系统 — 大境界突破时触发天劫
 * 玩家需要在限定时间内点击/操作来抵御天劫
 */

export const TRIBULATIONS = [
  {
    id: 'lightning',
    name: '雷劫',
    desc: '天降雷霆，考验修士肉身与神魂。',
    icon: '⚡',
    minRealm: 1, // 筑基期开始
    baseDamage: 3,
    rounds: 3,
  },
  {
    id: 'fire_trib',
    name: '火劫',
    desc: '三昧真火焚烧，需以灵气抵御。',
    icon: '🔥',
    minRealm: 2, // 结丹期开始
    baseDamage: 5,
    rounds: 4,
  },
  {
    id: 'wind',
    name: '风劫',
    desc: '九天罡风袭来，动摇道基。',
    icon: '🌪️',
    minRealm: 3, // 元婴期开始
    baseDamage: 8,
    rounds: 5,
  },
  {
    id: 'heart',
    name: '心魔劫',
    desc: '心魔入侵，考验道心是否坚定。',
    icon: '👁️',
    minRealm: 4, // 化神期开始
    baseDamage: 12,
    rounds: 6,
  },
  {
    id: 'heaven',
    name: '天道劫',
    desc: '天道不容，降下毁天灭地之劫。',
    icon: '☁️',
    minRealm: 5, // 炼虚期开始
    baseDamage: 20,
    rounds: 8,
  },
]

/**
 * 获取当前应该触发的天劫
 */
export function getTribulation(realmIndex) {
  // 从高到低找，用最高级的天劫
  const eligible = TRIBULATIONS.filter(t => realmIndex >= t.minRealm)
  if (eligible.length === 0) return null
  return eligible[eligible.length - 1]
}

/**
 * 渡劫小游戏状态
 */
export function createTribulationState(tribulation, realmIndex) {
  const rounds = tribulation.rounds
  const damage = tribulation.baseDamage + realmIndex * 2
  const timePerRound = Math.max(2000, 5000 - realmIndex * 300) // 每轮时间，最少2秒

  return {
    tribulationId: tribulation.id,
    tribulationName: tribulation.name,
    tribulationIcon: tribulation.icon,
    tribulationDesc: tribulation.desc,
    totalRounds: rounds,
    currentRound: 0,
    hp: 100,            // 玩家生命值
    maxHp: 100,
    damagePerRound: damage,
    timePerRound: timePerRound,
    roundStartTime: 0,
    isActive: false,
    isComplete: false,
    isWin: false,
    score: 0,           // 渡劫评分
    perfectRounds: 0,   // 完美轮数
  }
}

/**
 * 计算单轮渡劫结果
 * @param {number} reactionTime 玩家反应时间(ms)
 * @param {number} timePerRound 每轮限定时间(ms)
 * @param {number} damage 基础伤害
 * @returns {{ damage: number, isPerfect: boolean, isHit: boolean }}
 */
export function calcRoundResult(reactionTime, timePerRound, damage) {
  const ratio = reactionTime / timePerRound

  if (ratio < 0.3) {
    // 完美闪避
    return { damage: 0, isPerfect: true, isHit: false }
  } else if (ratio < 0.7) {
    // 部分抵挡
    const actualDamage = Math.floor(damage * 0.4)
    return { damage: actualDamage, isPerfect: false, isHit: true }
  } else if (ratio < 1.0) {
    // 被击中
    const actualDamage = Math.floor(damage * 0.8)
    return { damage: actualDamage, isPerfect: false, isHit: true }
  } else {
    // 超时，全额伤害
    return { damage: damage, isPerfect: false, isHit: true }
  }
}

/**
 * 计算渡劫成功后的额外奖励
 */
export function calcTribulationReward(tribulationState, realmIndex) {
  const baseExp = 100 * (realmIndex + 1) * (realmIndex + 1)
  const baseStones = 50 * (realmIndex + 1)

  // 完美轮数越多，奖励越高
  const perfectBonus = 1 + tribulationState.perfectRounds * 0.3

  return {
    exp: Math.floor(baseExp * perfectBonus),
    stones: Math.floor(baseStones * perfectBonus),
  }
}
