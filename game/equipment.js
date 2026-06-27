/**
 * 装备系统 — 穿戴法宝 + 战斗法宝
 */

// 品级
export const QUALITIES = [
  { id: 'common', name: '凡品', color: '#8a8a9a', multiplier: 1.0 },
  { id: 'fine', name: '黄品', color: '#ffd54f', multiplier: 1.3 },
  { id: 'rare', name: '玄品', color: '#4fc3f7', multiplier: 1.6 },
  { id: 'epic', name: '地品', color: '#ab47bc', multiplier: 2.0 },
  { id: 'legendary', name: '天品', color: '#ef5350', multiplier: 2.5 },
]

// 穿戴法宝槽位
export const EQUIP_SLOTS = [
  { id: 'weapon', name: '武器', icon: '⚔️', mainStat: 'attack' },
  { id: 'helmet', name: '头冠', icon: '👑', mainStat: 'defense' },
  { id: 'armor', name: '法袍', icon: '👘', mainStat: 'defense' },
  { id: 'gloves', name: '手套', icon: '🧤', mainStat: 'attack' },
  { id: 'pants', name: '护腿', icon: '👖', mainStat: 'defense' },
  { id: 'boots', name: '云靴', icon: '👢', mainStat: 'speed' },
]

// 穿戴法宝模板
export const EQUIP_TEMPLATES = [
  // 一品（炼气）
  { id: 'qingfeng_sword', name: '清风剑', slot: 'weapon', tier: 1, baseStat: 15, secondStat: 'critRate', secondVal: 0.02, minRealm: 0 },
  { id: 'qingfeng_crown', name: '清风冠', slot: 'helmet', tier: 1, baseStat: 10, secondStat: 'hp', secondVal: 30, minRealm: 0 },
  { id: 'qingfeng_robe', name: '清风袍', slot: 'armor', tier: 1, baseStat: 12, secondStat: 'hp', secondVal: 20, minRealm: 0 },
  { id: 'qingfeng_gloves', name: '清风手套', slot: 'gloves', tier: 1, baseStat: 8, secondStat: 'attack', secondVal: 5, minRealm: 0 },
  { id: 'qingfeng_pants', name: '清风腿甲', slot: 'pants', tier: 1, baseStat: 10, secondStat: 'defense', secondVal: 5, minRealm: 0 },
  { id: 'qingfeng_boots', name: '清风靴', slot: 'boots', tier: 1, baseStat: 5, secondStat: 'dodgeRate', secondVal: 0.02, minRealm: 0 },

  // 二品（筑基）
  { id: 'mingyue_sword', name: '明月剑', slot: 'weapon', tier: 2, baseStat: 40, secondStat: 'critRate', secondVal: 0.03, minRealm: 1 },
  { id: 'mingyue_crown', name: '明月冠', slot: 'helmet', tier: 2, baseStat: 30, secondStat: 'hp', secondVal: 80, minRealm: 1 },
  { id: 'mingyue_robe', name: '明月袍', slot: 'armor', tier: 2, baseStat: 35, secondStat: 'hp', secondVal: 60, minRealm: 1 },
  { id: 'mingyue_gloves', name: '明月手套', slot: 'gloves', tier: 2, baseStat: 25, secondStat: 'attack', secondVal: 15, minRealm: 1 },
  { id: 'mingyue_pants', name: '明月腿甲', slot: 'pants', tier: 2, baseStat: 28, secondStat: 'defense', secondVal: 12, minRealm: 1 },
  { id: 'mingyue_boots', name: '明月靴', slot: 'boots', tier: 2, baseStat: 15, secondStat: 'dodgeRate', secondVal: 0.03, minRealm: 1 },

  // 三品（结丹）
  { id: 'jincan_sword', name: '金蚕剑', slot: 'weapon', tier: 3, baseStat: 100, secondStat: 'critRate', secondVal: 0.05, minRealm: 2 },
  { id: 'jincan_crown', name: '金蚕冠', slot: 'helmet', tier: 3, baseStat: 80, secondStat: 'hp', secondVal: 200, minRealm: 2 },
  { id: 'jincan_robe', name: '金蚕袍', slot: 'armor', tier: 3, baseStat: 90, secondStat: 'hp', secondVal: 150, minRealm: 2 },
  { id: 'jincan_gloves', name: '金蚕手套', slot: 'gloves', tier: 3, baseStat: 60, secondStat: 'attack', secondVal: 30, minRealm: 2 },
  { id: 'jincan_pants', name: '金蚕腿甲', slot: 'pants', tier: 3, baseStat: 70, secondStat: 'defense', secondVal: 25, minRealm: 2 },
  { id: 'jincan_boots', name: '金蚕靴', slot: 'boots', tier: 3, baseStat: 40, secondStat: 'dodgeRate', secondVal: 0.04, minRealm: 2 },

  // 四品（元婴）
  { id: 'qiankun_sword', name: '乾坤剑', slot: 'weapon', tier: 4, baseStat: 250, secondStat: 'critRate', secondVal: 0.06, minRealm: 3 },
  { id: 'qiankun_crown', name: '乾坤冠', slot: 'helmet', tier: 4, baseStat: 200, secondStat: 'hp', secondVal: 500, minRealm: 3 },
  { id: 'qiankun_robe', name: '乾坤袍', slot: 'armor', tier: 4, baseStat: 220, secondStat: 'hp', secondVal: 400, minRealm: 3 },
  { id: 'qiankun_gloves', name: '乾坤手套', slot: 'gloves', tier: 4, baseStat: 150, secondStat: 'attack', secondVal: 60, minRealm: 3 },
  { id: 'qiankun_pants', name: '乾坤腿甲', slot: 'pants', tier: 4, baseStat: 180, secondStat: 'defense', secondVal: 50, minRealm: 3 },
  { id: 'qiankun_boots', name: '乾坤靴', slot: 'boots', tier: 4, baseStat: 100, secondStat: 'dodgeRate', secondVal: 0.05, minRealm: 3 },
]

// 战斗法宝
export const COMBAT_EQUIPS = [
  { id: 'flying_sword_1', name: '飞剑·凡', tier: 1, damage: 20, triggerChance: 0.10, minRealm: 0, cost: 500 },
  { id: 'flying_sword_2', name: '飞剑·灵', tier: 2, damage: 60, triggerChance: 0.12, minRealm: 1, cost: 3000 },
  { id: 'flying_sword_3', name: '飞剑·宝', tier: 3, damage: 150, triggerChance: 0.14, minRealm: 2, cost: 15000 },
  { id: 'flying_sword_4', name: '飞剑·仙', tier: 4, damage: 400, triggerChance: 0.16, minRealm: 3, cost: 80000 },
  { id: 'mirror_1', name: '照妖镜·凡', tier: 1, damage: 15, triggerChance: 0.15, minRealm: 0, cost: 600 },
  { id: 'mirror_2', name: '照妖镜·灵', tier: 2, damage: 45, triggerChance: 0.18, minRealm: 1, cost: 3500 },
  { id: 'bell_1', name: '金钟·凡', tier: 1, damage: 25, triggerChance: 0.08, minRealm: 0, cost: 700 },
  { id: 'bell_2', name: '金钟·灵', tier: 2, damage: 70, triggerChance: 0.10, minRealm: 1, cost: 4000 },
]

/**
 * 获取可用的穿戴法宝
 */
export function getAvailableEquips(realmIndex) {
  return EQUIP_TEMPLATES.filter(e => realmIndex >= e.minRealm)
}

/**
 * 获取可用的战斗法宝
 */
export function getAvailableCombatEquips(realmIndex) {
  return COMBAT_EQUIPS.filter(e => realmIndex >= e.minRealm)
}

/**
 * 计算装备属性（含品级加成）
 */
export function calcEquipStats(template, qualityId) {
  const quality = QUALITIES.find(q => q.id === qualityId) || QUALITIES[0]
  return {
    mainStat: Math.floor(template.baseStat * quality.multiplier),
    secondStat: template.secondStat,
    secondVal: template.secondVal * quality.multiplier,
  }
}

/**
 * 随机生成品级
 * 权重：凡品40% 黄品30% 玄品20% 地品8% 天品2%
 */
export function randomQuality() {
  const roll = Math.random() * 100
  if (roll < 40) return 'common'
  if (roll < 70) return 'fine'
  if (roll < 90) return 'rare'
  if (roll < 98) return 'epic'
  return 'legendary'
}
