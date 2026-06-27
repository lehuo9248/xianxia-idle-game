/**
 * 洞府系统 — 资源产出 + 聚灵阵
 */

export const CAVE_BUILDINGS = [
  { id: 'meat', name: '灵田', icon: '🥩', desc: '产出灵肉，用于炼体', baseOutput: 2, upgradeCost: 100, costScale: 1.5, maxLevel: 50 },
  { id: 'wood', name: '灵木林', icon: '🪵', desc: '产出灵木，用于建造', baseOutput: 2, upgradeCost: 100, costScale: 1.5, maxLevel: 50 },
  { id: 'herb', name: '灵药园', icon: '🌱', desc: '产出灵草，用于炼丹', baseOutput: 1, upgradeCost: 150, costScale: 1.5, maxLevel: 50 },
  { id: 'ore', name: '灵矿', icon: '⛏️', desc: '产出灵矿，用于炼器', baseOutput: 1, upgradeCost: 200, costScale: 1.5, maxLevel: 50 },
  { id: 'spirit', name: '聚灵阵', icon: '🌀', desc: '提升修炼速度', baseOutput: 0.05, upgradeCost: 500, costScale: 1.8, maxLevel: 30 },
]

/**
 * 计算建筑升级消耗
 */
export function getBuildingUpgradeCost(buildingId, currentLevel) {
  const building = CAVE_BUILDINGS.find(b => b.id === buildingId)
  if (!building) return 0
  return Math.floor(building.upgradeCost * Math.pow(building.costScale, currentLevel))
}

/**
 * 计算建筑产出
 */
export function getBuildingOutput(buildingId, level) {
  const building = CAVE_BUILDINGS.find(b => b.id === buildingId)
  if (!building || level <= 0) return 0
  return building.baseOutput * level
}
