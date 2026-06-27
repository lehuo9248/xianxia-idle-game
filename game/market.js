/**
 * 坊市系统 — 买卖突破丹/药草/材料
 */

// 坊市商品
export const MARKET_ITEMS = [
  // 突破丹（各境界）
  { id: 'market_pill_lianqi', name: '聚气丹', type: 'breakthrough', desc: '炼气期突破丹', price: 100, effect: { breakthroughPill: 'pill_lianqi', count: 1 }, minRealm: 0 },
  { id: 'market_pill_zhuji', name: '筑基丹', type: 'breakthrough', desc: '筑基期突破丹', price: 500, effect: { breakthroughPill: 'pill_zhuji', count: 1 }, minRealm: 1 },
  { id: 'market_pill_jindan', name: '金丹', type: 'breakthrough', desc: '金丹期突破丹', price: 2000, effect: { breakthroughPill: 'pill_jindan', count: 1 }, minRealm: 2 },
  { id: 'market_pill_yuanying', name: '元婴丹', type: 'breakthrough', desc: '元婴期突破丹', price: 10000, effect: { breakthroughPill: 'pill_yuanying', count: 1 }, minRealm: 3 },

  // 药草
  { id: 'market_herb_1', name: '药草×10', type: 'herb', desc: '炼制突破丹的材料', price: 100, effect: { herbs: 10 }, minRealm: 0 },
  { id: 'market_herb_2', name: '药草×50', type: 'herb', desc: '炼制突破丹的材料', price: 400, effect: { herbs: 50 }, minRealm: 0 },
  { id: 'market_herb_3', name: '药草×200', type: 'herb', desc: '炼制突破丹的材料', price: 1500, effect: { herbs: 200 }, minRealm: 1 },

  // 材料
  { id: 'market_mat_1', name: '材料×10', type: 'material', desc: '炼丹/制符材料', price: 50, effect: { materials: 10 }, minRealm: 0 },
  { id: 'market_mat_2', name: '材料×50', type: 'material', desc: '炼丹/制符材料', price: 200, effect: { materials: 50 }, minRealm: 0 },

  // 灵液
  { id: 'market_liquid_1', name: '灵液×50', type: 'liquid', desc: '肉身淬体', price: 200, effect: { spiritLiquid: 50 }, minRealm: 1 },

  // 乾坤袋
  { id: 'market_bag_copper', name: '铜戒', type: 'bag', desc: '储物戒+20格', price: 500, effect: { storageBag: 'bag_copper' }, minRealm: 0 },
  { id: 'market_bag_silver', name: '银戒', type: 'bag', desc: '储物戒+50格', price: 2000, effect: { storageBag: 'bag_silver' }, minRealm: 0 },
  { id: 'market_bag_gold', name: '金戒', type: 'bag', desc: '储物戒+100格', price: 10000, effect: { storageBag: 'bag_gold' }, minRealm: 1 },

  // 特殊
  { id: 'market_special_1', name: '聚灵符', type: 'talisman', desc: '临时提升修炼速度', price: 300, effect: { talisman: 'gathering' }, minRealm: 0 },
]

// 坊市刷新（每日随机商品）
export function getDailyMarketItems(realmIndex) {
  return MARKET_ITEMS.filter(item => realmIndex >= item.minRealm)
}

// 购买商品
export function buyMarketItem(state, itemId) {
  const item = MARKET_ITEMS.find(i => i.id === itemId)
  if (!item) return { success: false, reason: '商品不存在' }

  if (state.spiritStones < item.price) {
    return { success: false, reason: '灵石不足' }
  }

  // 扣除灵石
  state.spiritStones -= item.price

  // 应用效果
  if (item.effect.breakthroughPill) {
    // 突破丹加入突破丹库存
    const pillId = item.effect.breakthroughPill
    state.breakthroughPills[pillId] = (state.breakthroughPills[pillId] || 0) + (item.effect.count || 1)
  }
  if (item.effect.herbs) state.herbs += item.effect.herbs
  if (item.effect.materials) state.materials += item.effect.materials
  if (item.effect.spiritLiquid) state.spiritLiquid += item.effect.spiritLiquid
  if (item.effect.storageBag) {
    // 乾坤袋放进库存，双击使用才升级
    state.inventoryBags[item.effect.storageBag] = (state.inventoryBags[item.effect.storageBag] || 0) + 1
  }
  if (item.effect.talisman) {
    const talisman = { id: item.effect.talisman, endTime: Date.now() + 1800000 }
    state.activeTalismans.push(talisman)
  }

  return { success: true, item }
}

// 出售材料（按半价回收）
export function sellMaterials(state, amount) {
  if (state.materials < amount) {
    return { success: false, reason: '材料不足' }
  }

  state.materials -= amount
  const gain = Math.floor(amount * 25)
  state.spiritStones += gain

  return { success: true, gain }
}

// 出售药草
export function sellHerbs(state, amount) {
  if (state.herbs < amount) {
    return { success: false, reason: '药草不足' }
  }

  state.herbs -= amount
  const gain = Math.floor(amount * 30) // 药草比材料贵
  state.spiritStones += gain

  return { success: true, gain }
}
