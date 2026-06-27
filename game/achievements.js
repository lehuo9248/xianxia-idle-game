/**
 * 成就系统 — 达成目标给永久加成
 */

export const ACHIEVEMENTS = [
  // ==================== 修炼类 ====================
  { id: 'first_breakthrough', name: '初窥门径', desc: '第一次突破成功', icon: '⭐', category: '修炼',
    condition: (s) => s.breakthroughCount >= 1, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'ten_breakthroughs', name: '小有成就', desc: '累计突破10次', icon: '🌟', category: '修炼',
    condition: (s) => s.breakthroughCount >= 10, reward: { speedBonus: 0.1 }, rewardDesc: '修炼速度+10%' },
  { id: 'fifty_breakthroughs', name: '百折不挠', desc: '累计突破50次', icon: '💫', category: '修炼',
    condition: (s) => s.breakthroughCount >= 50, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },
  { id: 'hundred_breakthroughs', name: '千锤百炼', desc: '累计突破100次', icon: '🔥', category: '修炼',
    condition: (s) => s.breakthroughCount >= 100, reward: { breakthroughBonus: 0.1 }, rewardDesc: '突破概率+10%' },

  // ==================== 境界类 ====================
  { id: 'reach_zhuji', name: '筑基有成', desc: '达到筑基期', icon: '🏛️', category: '境界',
    condition: (s) => s.realmIndex >= 1, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'reach_jindan', name: '金丹大道', desc: '达到金丹期', icon: '💎', category: '境界',
    condition: (s) => s.realmIndex >= 2, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
  { id: 'reach_yuanying', name: '元婴出窍', desc: '达到元婴期', icon: '👶', category: '境界',
    condition: (s) => s.realmIndex >= 3, reward: { speedBonus: 0.1 }, rewardDesc: '修炼速度+10%' },
  { id: 'reach_huashen', name: '化神归一', desc: '达到化神期', icon: '🌌', category: '境界',
    condition: (s) => s.realmIndex >= 4, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },
  { id: 'reach_dacheng', name: '大乘圆满', desc: '达到大乘期', icon: '☁️', category: '境界',
    condition: (s) => s.realmIndex >= 8, reward: { speedBonus: 0.2 }, rewardDesc: '修炼速度+20%' },
  { id: 'reach_sanxian', name: '散仙之境', desc: '达到散仙期', icon: '✨', category: '境界',
    condition: (s) => s.realmIndex >= 10, reward: { breakthroughBonus: 0.1 }, rewardDesc: '突破概率+10%' },
  { id: 'reach_shengren', name: '圣人之境', desc: '达到圣人期', icon: '👑', category: '境界',
    condition: (s) => s.realmIndex >= 22, reward: { speedBonus: 0.5 }, rewardDesc: '修炼速度+50%' },

  // ==================== 资源类 ====================
  { id: 'rich_1000', name: '小有积蓄', desc: '累计获得1,000灵石', icon: '💰', category: '资源',
    condition: (s) => s.totalStones >= 1000, reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'rich_100000', name: '腰缠万贯', desc: '累计获得10万灵石', icon: '💎', category: '资源',
    condition: (s) => s.totalStones >= 100000, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
  { id: 'rich_10000000', name: '富甲一方', desc: '累计获得1,000万灵石', icon: '👑', category: '资源',
    condition: (s) => s.totalStones >= 10000000, reward: { resourceBonus: 0.2 }, rewardDesc: '资源产出+20%' },
  { id: 'rich_1000000000', name: '富可敌国', desc: '累计获得10亿灵石', icon: '🏆', category: '资源',
    condition: (s) => s.totalStones >= 1000000000, reward: { resourceBonus: 0.3 }, rewardDesc: '资源产出+30%' },

  // ==================== 炼丹类 ====================
  { id: 'first_pill', name: '初学炼丹', desc: '炼丹等级达到2级', icon: '⚗️', category: '炼丹',
    condition: (s) => s.alchemyLevel >= 2, reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'alchemy_5', name: '炼丹入门', desc: '炼丹等级达到5级', icon: '🧪', category: '炼丹',
    condition: (s) => s.alchemyLevel >= 5, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },
  { id: 'alchemy_10', name: '炼丹大师', desc: '炼丹等级达到10级', icon: '🏆', category: '炼丹',
    condition: (s) => s.alchemyLevel >= 10, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },

  // ==================== 渡劫类 ====================
  { id: 'first_tribulation', name: '初次渡劫', desc: '第一次成功渡劫', icon: '⚡', category: '渡劫',
    condition: (s) => s.tribulationCount >= 1, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'tribulation_5', name: '渡劫老手', desc: '成功渡劫5次', icon: '🌩️', category: '渡劫',
    condition: (s) => s.tribulationCount >= 5, reward: { breakthroughBonus: 0.1 }, rewardDesc: '突破概率+10%' },
  { id: 'tribulation_10', name: '渡劫宗师', desc: '成功渡劫10次', icon: '🏆', category: '渡劫',
    condition: (s) => s.tribulationCount >= 10, reward: { speedBonus: 0.15 }, rewardDesc: '修炼速度+15%' },

  // ==================== 秘境类 ====================
  { id: 'dungeon_10', name: '秘境新手', desc: '探索秘境10次', icon: '🗺️', category: '秘境',
    condition: (s) => s.dungeonClears >= 10, reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'dungeon_100', name: '秘境探索者', desc: '探索秘境100次', icon: '🏆', category: '秘境',
    condition: (s) => s.dungeonClears >= 100, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
  { id: 'dungeon_1000', name: '秘境大师', desc: '探索秘境1000次', icon: '👑', category: '秘境',
    condition: (s) => s.dungeonClears >= 1000, reward: { resourceBonus: 0.2 }, rewardDesc: '资源产出+20%' },

  // ==================== 功法类 ====================
  { id: 'technique_3', name: '博采众长', desc: '学会3本功法', icon: '📖', category: '功法',
    condition: (s) => (s.learnedTechniques || []).length >= 3, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'technique_5', name: '融会贯通', desc: '学会5本功法', icon: '📚', category: '功法',
    condition: (s) => (s.learnedTechniques || []).length >= 5, reward: { speedBonus: 0.1 }, rewardDesc: '修炼速度+10%' },
  { id: 'technique_10', name: '博古通今', desc: '学会10本功法', icon: '🏆', category: '功法',
    condition: (s) => (s.learnedTechniques || []).length >= 10, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },

  // ==================== 法术类 ====================
  { id: 'spell_3', name: '初窥法术', desc: '学会3种法术', icon: '⚡', category: '法术',
    condition: (s) => (s.learnedSpells || []).length >= 3, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'spell_6', name: '法术小成', desc: '学会6种法术', icon: '🔥', category: '法术',
    condition: (s) => (s.learnedSpells || []).length >= 6, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },
  { id: 'spell_12', name: '法术大成', desc: '学会12种法术', icon: '🏆', category: '法术',
    condition: (s) => (s.learnedSpells || []).length >= 12, reward: { speedBonus: 0.1 }, rewardDesc: '修炼速度+10%' },

  // ==================== NPC类 ====================
  { id: 'npc_5', name: '广结善缘', desc: '结交5位修士', icon: '👥', category: '社交',
    condition: (s) => s.npcs.length >= 5, reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'npc_10', name: '朋友遍天下', desc: '结交10位修士', icon: '🤝', category: '社交',
    condition: (s) => s.npcs.length >= 10, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
  { id: 'first_companion', name: '喜结良缘', desc: '结缘第一位道侣', icon: '💕', category: '社交',
    condition: (s) => s.npcs.some(n => n.isDaoCompanion), reward: { speedBonus: 0.1 }, rewardDesc: '修炼速度+10%' },
  { id: 'first_child', name: '子嗣传承', desc: '获得第一个子嗣', icon: '👶', category: '社交',
    condition: (s) => s.children.length >= 1, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
  { id: 'children_3', name: '开枝散叶', desc: '获得3个子嗣', icon: '👨‍👩‍👧', category: '社交',
    condition: (s) => s.children.length >= 3, reward: { speedBonus: 0.15 }, rewardDesc: '修炼速度+15%' },

  // ==================== 内修类 ====================
  { id: 'internal_5', name: '内修入门', desc: '任意内修技能达到5级', icon: '🔮', category: '内修',
    condition: (s) => Object.values(s.internalLevels || {}).some(v => v >= 5), reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'internal_10', name: '内修小成', desc: '任意内修技能达到10级', icon: '✨', category: '内修',
    condition: (s) => Object.values(s.internalLevels || {}).some(v => v >= 10), reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },

  // ==================== 洞府类 ====================
  { id: 'cave_5', name: '洞府初成', desc: '任意建筑达到5级', icon: '🏠', category: '洞府',
    condition: (s) => Object.values(s.caveBuildings || {}).some(v => v >= 5), reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'cave_10', name: '洞府小成', desc: '任意建筑达到10级', icon: '🏰', category: '洞府',
    condition: (s) => Object.values(s.caveBuildings || {}).some(v => v >= 10), reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },

  // ==================== 肉身类 ====================
  { id: 'body_1', name: '铁骨铮铮', desc: '肉身达到铁骨境', icon: '🦴', category: '肉身',
    condition: (s) => s.bodyLevel >= 1, reward: { speedBonus: 0.05 }, rewardDesc: '修炼速度+5%' },
  { id: 'body_3', name: '铜皮铁骨', desc: '肉身达到银身境', icon: '🛡️', category: '肉身',
    condition: (s) => s.bodyLevel >= 3, reward: { breakthroughBonus: 0.05 }, rewardDesc: '突破概率+5%' },

  // ==================== 历练类 ====================
  { id: 'adventure_1', name: '初出茅庐', desc: '完成第一次历练', icon: '🗺️', category: '历练',
    condition: (s) => (s.adventureCount || 0) >= 1, reward: { resourceBonus: 0.05 }, rewardDesc: '资源产出+5%' },
  { id: 'adventure_10', name: '历练老手', desc: '完成10次历练', icon: '🏆', category: '历练',
    condition: (s) => (s.adventureCount || 0) >= 10, reward: { resourceBonus: 0.1 }, rewardDesc: '资源产出+10%' },
]

/**
 * 检查并返回新解锁的成就
 */
export function checkAchievements(state, unlockedIds) {
  const newAchievements = []
  for (const achievement of ACHIEVEMENTS) {
    if (unlockedIds.includes(achievement.id)) continue
    if (achievement.condition(state)) {
      newAchievements.push(achievement)
    }
  }
  return newAchievements
}

/**
 * 计算成就总加成
 */
export function calcAchievementBonuses(unlockedIds) {
  let speedBonus = 0
  let breakthroughBonus = 0
  let resourceBonus = 0

  for (const achievement of ACHIEVEMENTS) {
    if (!unlockedIds.includes(achievement.id)) continue
    if (achievement.reward.speedBonus) speedBonus += achievement.reward.speedBonus
    if (achievement.reward.breakthroughBonus) breakthroughBonus += achievement.reward.breakthroughBonus
    if (achievement.reward.resourceBonus) resourceBonus += achievement.reward.resourceBonus
  }

  return { speedBonus, breakthroughBonus, resourceBonus }
}

/**
 * 获取成就分类列表
 */
export function getAchievementCategories() {
  const categories = {}
  for (const a of ACHIEVEMENTS) {
    if (!categories[a.category]) categories[a.category] = []
    categories[a.category].push(a)
  }
  return categories
}
