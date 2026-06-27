/**
 * 灵根系统 — 开局随机五行灵根，影响修炼各方面
 */

export const ROOTS = [
  {
    id: 'metal',
    name: '金灵根',
    element: '金',
    icon: '⚔️',
    color: '#ffd54f',
    desc: '金主义，锐利果决。突破概率小幅提升。',
    bonuses: {
      speedBonus: 0,
      breakthroughBonus: 0.08,
      resourceBonus: 0,
    },
  },
  {
    id: 'wood',
    name: '木灵根',
    element: '木',
    icon: '🌿',
    color: '#66bb6a',
    desc: '木主生，生生不息。修炼速度小幅提升。',
    bonuses: {
      speedBonus: 0.15,
      breakthroughBonus: 0,
      resourceBonus: 0,
    },
  },
  {
    id: 'water',
    name: '水灵根',
    element: '水',
    icon: '💧',
    color: '#4fc3f7',
    desc: '水主智，灵活变通。资源产出小幅提升。',
    bonuses: {
      speedBonus: 0,
      breakthroughBonus: 0,
      resourceBonus: 0.2,
    },
  },
  {
    id: 'fire',
    name: '火灵根',
    element: '火',
    icon: '🔥',
    color: '#ef5350',
    desc: '火主烈，修炼迅猛但根基不稳。速度大增，突破略难。',
    bonuses: {
      speedBonus: 0.3,
      breakthroughBonus: -0.05,
      resourceBonus: 0,
    },
  },
  {
    id: 'earth',
    name: '土灵根',
    element: '土',
    icon: '🏔️',
    color: '#8d6e63',
    desc: '土主厚，厚积薄发。突破概率和资源产出均衡提升。',
    bonuses: {
      speedBonus: 0.05,
      breakthroughBonus: 0.05,
      resourceBonus: 0.1,
    },
  },
]

/**
 * 随机生成灵根
 * 权重：金20% 木20% 水20% 火20% 土20%
 */
export function randomSpiritRoot() {
  const weights = [20, 20, 20, 20, 20]
  const total = weights.reduce((a, b) => a + b, 0)
  let roll = Math.random() * total
  for (let i = 0; i < weights.length; i++) {
    roll -= weights[i]
    if (roll <= 0) return ROOTS[i]
  }
  return ROOTS[0]
}

/**
 * 根据ID获取灵根
 */
export function getRootById(id) {
  return ROOTS.find(r => r.id === id) || ROOTS[0]
}
