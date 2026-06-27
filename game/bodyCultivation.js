/**
 * 肉身系统 — 灵液淬体，加防御血量
 */

export const BODY_REALMS = [
  { id: 'iron', name: '铁骨境', icon: '🦴', defense: 10, hp: 50, cost: 20 },
  { id: 'copper', name: '铜皮境', icon: '🛡️', defense: 25, hp: 120, cost: 60 },
  { id: 'silver', name: '银身境', icon: '⚔️', defense: 60, hp: 300, cost: 200 },
  { id: 'gold', name: '金身境', icon: '👑', defense: 150, hp: 750, cost: 800 },
  { id: 'diamond', name: '不灭金身', icon: '💎', defense: 400, hp: 2000, cost: 3000 },
  { id: 'immortal', name: '仙体初成', icon: '🌟', defense: 1000, hp: 5000, cost: 15000 },
]

/**
 * 获取肉身升级消耗（灵液）
 */
export function getBodyUpgradeCost(bodyLevel) {
  if (bodyLevel >= BODY_REALMS.length) return Infinity
  return BODY_REALMS[bodyLevel].cost
}

/**
 * 获取肉身属性加成
 */
export function getBodyBonuses(bodyLevel) {
  let defense = 0
  let hp = 0
  for (let i = 0; i < bodyLevel && i < BODY_REALMS.length; i++) {
    defense += BODY_REALMS[i].defense
    hp += BODY_REALMS[i].hp
  }
  return { defense, hp }
}
