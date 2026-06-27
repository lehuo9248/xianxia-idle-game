/**
 * 乾坤袋系统 — 仓储管理
 */

// 乾坤袋品级（作为物品）
export const STORAGE_BAGS = [
  { id: 'bag_copper', name: '铜戒', desc: '储物戒+20格', slots: 20, icon: '💍', color: '#cd7f32', price: 500, minRealm: 0 },
  { id: 'bag_silver', name: '银戒', desc: '储物戒+50格', slots: 50, icon: '💍', color: '#c0c0c0', price: 2000, minRealm: 0 },
  { id: 'bag_gold', name: '金戒', desc: '储物戒+100格', slots: 100, icon: '💍', color: '#ffd54f', price: 10000, minRealm: 1 },
  { id: 'bag_spirit', name: '灵戒', desc: '储物戒+200格', slots: 200, icon: '💍', color: '#4fc3f7', price: 0, minRealm: 1 },
  { id: 'bag_xuan', name: '玄戒', desc: '储物戒+500格', slots: 500, icon: '💍', color: '#ab47bc', price: 0, minRealm: 2 },
  { id: 'bag_earth', name: '地戒', desc: '储物戒+1000格', slots: 1000, icon: '💍', color: '#8d6e63', price: 0, minRealm: 3 },
  { id: 'bag_heaven', name: '天戒', desc: '储物戒+2000格', slots: 2000, icon: '💍', color: '#ffd54f', price: 0, minRealm: 4 },
  { id: 'bag_immortal', name: '仙戒', desc: '储物戒+5000格', slots: 5000, icon: '💍', color: '#ef5350', price: 0, minRealm: 10 },
]

/**
 * 获取当前总容量
 */
export function getTotalCapacity(bonusSlots) {
  return 100 + (bonusSlots || 0)
}

/**
 * 获取乾坤袋信息
 */
export function getBagInfo(bagId) {
  return STORAGE_BAGS.find(b => b.id === bagId)
}

/**
 * 使用乾坤袋（升级容量）
 */
export function useStorageBag(state, bagId) {
  const bag = STORAGE_BAGS.find(b => b.id === bagId)
  if (!bag) return { success: false, reason: '未知乾坤袋' }

  // 检查是否有这个物品
  const itemCount = state.inventoryBags[bagId] || 0
  if (itemCount <= 0) return { success: false, reason: '没有这个乾坤袋' }

  // 消耗一个
  state.inventoryBags[bagId] = itemCount - 1

  // 增加容量
  state.storageBonusSlots = (state.storageBonusSlots || 0) + bag.slots

  return { success: true, bag, newCapacity: getTotalCapacity(state.storageBonusSlots) }
}
