/**
 * PVP系统 — 写好但不启用
 * 包含：门派大比、掌门争夺
 */

export const PVP_ENABLED = false // 开关

export const PVP_CONFIG = {
  dailyChallenges: 5,      // 每日挑战次数
  settleHour: 22,          // 每晚10点结算
  rewards: {
    win: { stones: 500, contribution: 50 },
    lose: { stones: 100, contribution: 10 },
  },
}

/**
 * 生成NPC对手（基于玩家境界）
 */
export function generateOpponent(realmIndex) {
  const names = ['张三丰', '李逍遥', '赵灵儿', '王重阳', '黄药师', '欧阳锋', '段智兴', '洪七公']
  const name = names[Math.floor(Math.random() * names.length)]
  const basePower = (realmIndex + 1) * 100
  const variance = Math.floor(Math.random() * basePower * 0.4) - basePower * 0.2

  return {
    name,
    attack: Math.floor(basePower * 1.2 + variance),
    defense: Math.floor(basePower * 1.0 + variance),
    hp: Math.floor(basePower * 5 + variance * 2),
  }
}

/**
 * 计算PVP战斗结果
 */
export function calcPvPBattle(playerStats, opponentStats) {
  const playerDmg = Math.max(1, playerStats.attack - opponentStats.defense)
  const opponentDmg = Math.max(1, opponentStats.attack - playerStats.defense)

  const playerRounds = Math.ceil(opponentStats.hp / playerDmg)
  const opponentRounds = Math.ceil(playerStats.hp / opponentDmg)

  return {
    win: playerRounds <= opponentRounds,
    playerDmg,
    opponentDmg,
    playerRounds,
    opponentRounds,
  }
}
