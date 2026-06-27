/**
 * 开局设定系统 — 角色创建
 */

// 性别
export const GENDERS = [
  { id: 'male', name: '男', icon: '♂' },
  { id: 'female', name: '女', icon: '♀' },
]

// 出身
export const BACKGROUNDS = [
  {
    id: 'farmer',
    name: '农家子弟',
    desc: '出身田间，根基扎实。',
    icon: '🌾',
    bonuses: { hp: 50, defense: 5, stoneBonus: 0 },
    startStones: 80,
    startMaterials: 10,
  },
  {
    id: 'merchant',
    name: '商贾之后',
    desc: '家境殷实，灵石充裕。',
    icon: '💰',
    bonuses: { hp: 0, attack: 0, stoneBonus: 0.2 },
    startStones: 300,
    startMaterials: 5,
  },
  {
    id: 'noble',
    name: '世家子弟',
    desc: '名门望族，天赋异禀。',
    icon: '👑',
    bonuses: { hp: 30, attack: 10, speedBonus: 0.1 },
    startStones: 150,
    startMaterials: 8,
  },
  {
    id: 'wanderer',
    name: '江湖散人',
    desc: '四处漂泊，见多识广。',
    icon: '🗡️',
    bonuses: { dodgeRate: 0.05, critRate: 0.03, expBonus: 0.05 },
    startStones: 50,
    startMaterials: 15,
  },
  {
    id: 'scholar',
    name: '书香门第',
    desc: '饱读诗书，悟性极高。',
    icon: '📚',
    bonuses: { expBonus: 0.15, speedBonus: 0.05 },
    startStones: 100,
    startMaterials: 5,
  },
  {
    id: 'orphan',
    name: '孤儿',
    desc: '无依无靠，但意志坚定。',
    icon: '🔥',
    bonuses: { hp: 80, attack: 8, breakthroughBonus: 0.05 },
    startStones: 30,
    startMaterials: 3,
  },
]

// 天赋
export const TALENTS = [
  {
    id: 'dull',
    name: '愚钝',
    desc: '修炼缓慢，但根基扎实。',
    icon: '🐢',
    color: '#8a8a9a',
    speedBonus: -0.1,
    breakthroughBonus: 0.05,
    weight: 15,
  },
  {
    id: 'normal',
    name: '普通',
    desc: '平平无奇，勤能补拙。',
    icon: '👤',
    color: '#e0d5c0',
    speedBonus: 0,
    breakthroughBonus: 0,
    weight: 40,
  },
  {
    id: 'clever',
    name: '聪慧',
    desc: '领悟力强，修炼较快。',
    icon: '💡',
    color: '#4fc3f7',
    speedBonus: 0.15,
    breakthroughBonus: 0,
    weight: 25,
  },
  {
    id: 'genius',
    name: '天才',
    desc: '百年一遇的修炼奇才。',
    icon: '⭐',
    color: '#ffd54f',
    speedBonus: 0.3,
    breakthroughBonus: 0.05,
    weight: 12,
  },
  {
    id: 'peerless',
    name: '绝世天骄',
    desc: '万年一遇，天道眷顾。',
    icon: '🌟',
    color: '#ef5350',
    speedBonus: 0.5,
    breakthroughBonus: 0.1,
    weight: 5,
  },
  {
    id: 'cursed',
    name: '天妒之体',
    desc: '修炼极快，但突破极难。',
    icon: '💀',
    color: '#ab47bc',
    speedBonus: 0.8,
    breakthroughBonus: -0.15,
    weight: 3,
  },
]

// 气运
export const FORTUNES = [
  { id: 'terrible', name: '霉运当头', icon: '💀', color: '#ef5350', luckBonus: -0.3, weight: 5 },
  { id: 'bad', name: '时运不济', icon: '🌧️', color: '#8a8a9a', luckBonus: -0.1, weight: 15 },
  { id: 'normal_f', name: '平平淡淡', icon: '☁️', color: '#e0d5c0', luckBonus: 0, weight: 40 },
  { id: 'good', name: '小有运气', icon: '🌤️', color: '#4fc3f7', luckBonus: 0.15, weight: 25 },
  { id: 'great', name: '鸿运当头', icon: '☀️', color: '#ffd54f', luckBonus: 0.3, weight: 10 },
  { id: 'blessed', name: '天命之子', icon: '🌈', color: '#ef5350', luckBonus: 0.5, weight: 5 },
]

// 性格（影响NPC互动）
export const PLAYER_PERSONALITIES = [
  { id: 'gentle', name: '温文尔雅', icon: '📖', desc: '待人和善，好感获取+20%', giftBonus: 1.2, chatBonus: 1.2 },
  { id: 'fiery', name: '豪爽直率', icon: '🔥', desc: '性格直爽，切磋胜率+10%', duelBonus: 1.1, giftBonus: 0.9 },
  { id: 'cold_p', name: '冷峻孤高', icon: '❄️', desc: '不易亲近，但双修效果+20%', dualBonus: 1.2, chatBonus: 0.7 },
  { id: 'cunning_p', name: '机敏狡黠', icon: '🦊', desc: '善于察言观色，交谈效果+30%', chatBonus: 1.3, giftBonus: 1.0 },
  { id: 'righteous', name: '正气凛然', icon: '⚔️', desc: '正义之士，门派贡献获取+20%', contributionBonus: 1.2 },
  { id: 'demonic', name: '亦正亦邪', icon: '🌑', desc: '不拘小节，修炼速度+10%，好感获取-10%', speedBonus: 0.1, giftBonus: 0.9 },
]

/**
 * 随机天赋（带权重）
 */
export function randomTalent() {
  return weightedRandom(TALENTS)
}

/**
 * 随机气运（带权重）
 */
export function randomFortune() {
  return weightedRandom(FORTUNES)
}

/**
 * 加权随机
 */
function weightedRandom(items) {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0)
  let roll = Math.random() * totalWeight
  for (const item of items) {
    roll -= item.weight
    if (roll <= 0) return item
  }
  return items[items.length - 1]
}

/**
 * 随机姓名
 */
export function randomName(gender) {
  const maleNames = ['云飞', '天行', '凌风', '无极', '破军', '长歌', '孤鸿', '归墟', '太初', '青玄', '玉衡', '玄霜', '赤焰', '寒霜', '星辰']
  const femaleNames = ['紫烟', '清雅', '若水', '明月', '碧落', '幽兰', '素心', '飞雪', '惊鸿', '望舒', '羲和', '瑶光', '青莲', '白凤', '残雪']
  const surnames = ['张', '李', '王', '赵', '陈', '刘', '杨', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '郭', '林', '何', '高', '罗']

  const surname = surnames[Math.floor(Math.random() * surnames.length)]
  const namePool = gender === 'female' ? femaleNames : maleNames
  const name = namePool[Math.floor(Math.random() * namePool.length)]
  return surname + name
}
