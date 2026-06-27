/**
 * NPC 系统 — 修士生成、交互、关系
 */

// 姓氏池
const SURNAMES = ['张', '李', '王', '赵', '陈', '刘', '杨', '黄', '周', '吴', '徐', '孙', '马', '朱', '胡', '郭', '林', '何', '高', '罗', '郑', '梁', '谢', '宋', '唐', '韩', '冯', '董', '程', '蔡', '彭', '潘', '袁', '于', '余', '叶', '蒋', '杜', '苏', '魏']
const MALE_NAMES = ['云飞', '天行', '凌风', '无极', '破军', '长歌', '孤鸿', '归墟', '太初', '青玄', '玉衡', '赤焰', '寒霜', '星辰', '玄霜']
const FEMALE_NAMES = ['紫烟', '清雅', '若水', '明月', '碧落', '青莲', '白凤', '幽兰', '素心', '飞雪', '惊鸿', '残雪', '望舒', '羲和', '瑶光']

// 交谈对话（按好感度分级）
const CHAT_DIALOGUES = {
  low: [ // 0-39
    '……你有什么事吗？',
    '我们不太熟吧。',
    '有话快说，我还有事。',
    '你这人倒是有趣。',
    '嗯，知道了。',
  ],
  mid: [ // 40-69
    '道友今日修炼可还顺利？',
    '最近坊市出了不少好东西，你可曾去看看？',
    '我最近在研究一门功法，颇有心得。',
    '你我投缘，日后多走动。',
    '听说最近秘境出了宝物，要不要一起去？',
  ],
  high: [ // 70-89
    '与道友论道，收获颇丰啊！',
    '你我相识已久，有何难处尽管开口。',
    '这瓶丹药你拿着，权当我的一点心意。',
    '下次渡劫，我来为你护法！',
    '能认识你，是我此生之幸。',
  ],
  max: [ // 90-100
    '此生能遇知己，夫复何求。',
    '你我之间，何须多言。',
    '无论天涯海角，我都随你去。',
    '愿与君共修大道，同参长生。',
    '你就是我的道。',
  ],
}
const PERSONALITIES = [
  { id: 'kind', name: '温和', giftBonus: 1.3, chatBonus: 1.2, duelChance: 0.3, dualChance: 0.4 },
  { id: 'proud', name: '高傲', giftBonus: 0.8, chatBonus: 0.7, duelChance: 0.6, dualChance: 0.2 },
  { id: 'greedy', name: '贪婪', giftBonus: 1.5, chatBonus: 0.9, duelChance: 0.4, dualChance: 0.3 },
  { id: 'cold', name: '冷漠', giftBonus: 0.6, chatBonus: 0.5, duelChance: 0.5, dualChance: 0.1 },
  { id: 'wild', name: '豪爽', giftBonus: 1.0, chatBonus: 1.3, duelChance: 0.7, dualChance: 0.5 },
  { id: 'cunning', name: '狡黠', giftBonus: 1.1, chatBonus: 1.0, duelChance: 0.2, dualChance: 0.3 },
]

// 关系等级
export const RELATION_LEVELS = [
  { min: 0, max: 19, name: '路人', color: '#8a8a9a' },
  { min: 20, max: 39, name: '认识', color: '#4fc3f7' },
  { min: 40, max: 59, name: '道友', color: '#66bb6a' },
  { min: 60, max: 79, name: '挚友', color: '#ffd54f' },
  { min: 80, max: 94, name: '知己', color: '#ab47bc' },
  { min: 95, max: 100, name: '道侣', color: '#ef5350' },
]

// NPC 来源类型
export const NPC_SOURCES = {
  sect: { name: '同门', icon: '🏛️', baseAffinity: 20 },
  dungeon: { name: '秘境偶遇', icon: '🏚️', baseAffinity: 5 },
  tribulation: { name: '渡劫见证', icon: '⚡', baseAffinity: 10 },
  wander: { name: '游历相遇', icon: '🗺️', baseAffinity: 0 },
  market: { name: '坊市', icon: '🏪', baseAffinity: 5 },
  event: { name: '机缘', icon: '✨', baseAffinity: 5 },
}

/**
 * 生成随机 NPC
 */
export function generateNpc(playerRealmIndex, source) {
  const gender = Math.random() < 0.5 ? 'male' : 'female'
  const surname = SURNAMES[Math.floor(Math.random() * SURNAMES.length)]
  const namePool = gender === 'male' ? MALE_NAMES : FEMALE_NAMES
  const name = namePool[Math.floor(Math.random() * namePool.length)]
  const personality = PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)]
  const sourceConfig = NPC_SOURCES[source] || NPC_SOURCES.wander

  // 境界在玩家 ±1 范围内
  const realmOffset = Math.floor(Math.random() * 3) - 1
  const npcRealm = Math.max(0, Math.min(playerRealmIndex + realmOffset, 7))

  const rootTypes = ['metal', 'wood', 'water', 'fire', 'earth']
  const root = rootTypes[Math.floor(Math.random() * rootTypes.length)]

  return {
    id: `npc_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    name: surname + name,
    gender,
    realmIndex: npcRealm,
    rootId: root,
    personalityId: personality.id,
    affinity: sourceConfig.baseAffinity,
    source: source,
    metTime: Date.now(),
    lastInteraction: Date.now(),
    isDaoCompanion: false,
    canDualCultivate: false,
    pregnant: false,
    pregnantTime: 0,
    childId: null,
  }
}

/**
 * 获取关系等级
 */
export function getRelationLevel(affinity) {
  return RELATION_LEVELS.find(r => affinity >= r.min && affinity <= r.max) || RELATION_LEVELS[0]
}

/**
 * 获取性格配置
 */
export function getPersonality(personalityId) {
  return PERSONALITIES.find(p => p.id === personalityId) || PERSONALITIES[0]
}

/**
 * 获取交谈对话（根据好感度和关系）
 */
export function getChatDialogue(affinity, isDaoCompanion = false) {
  // 道侣专属对话
  if (isDaoCompanion) {
    const companionDialogues = [
      '此生能遇知己，夫复何求。',
      '你我之间，何须多言。',
      '无论天涯海角，我都随你去。',
      '愿与君共修大道，同参长生。',
      '你就是我的道。',
      '今日修炼辛苦了，我为你护法。',
      '与你双修，是我此生最大的机缘。',
      '天道茫茫，有你相伴，足矣。',
    ]
    return companionDialogues[Math.floor(Math.random() * companionDialogues.length)]
  }

  let pool
  if (affinity >= 90) pool = CHAT_DIALOGUES.max
  else if (affinity >= 70) pool = CHAT_DIALOGUES.high
  else if (affinity >= 40) pool = CHAT_DIALOGUES.mid
  else pool = CHAT_DIALOGUES.low

  return pool[Math.floor(Math.random() * pool.length)]
}

/**
 * 获取性别显示
 */
export function getGenderDisplay(gender) {
  return gender === 'male' ? '♂ 男' : '♀ 女'
}

/**
 * 检查能否结为道侣（同性不可，需好感度≥95）
 */
export function canBond(npc, playerGender) {
  if (npc.gender === playerGender) return { ok: false, reason: '同性无法结为道侣' }
  if (npc.affinity < 95) return { ok: false, reason: `好感度不足（${npc.affinity}/95）` }
  if (npc.isDaoCompanion) return { ok: false, reason: '已是道侣' }
  return { ok: true }
}

/**
 * 检查能否双修（需好感度≥80）
 */
export function canDual(npc, playerGender) {
  if (npc.gender === playerGender) return { ok: false, reason: '同性无法双修' }
  if (npc.affinity < 80) return { ok: false, reason: `好感度不足（${npc.affinity}/80）` }
  return { ok: true }
}

/**
 * 送礼 — 提升好感度
 */
export function interactGift(npc, giftValue) {
  const personality = getPersonality(npc.personalityId)
  const gain = Math.floor(giftValue * personality.giftBonus)
  npc.affinity = Math.min(100, npc.affinity + gain)
  npc.lastInteraction = Date.now()
  return { success: true, gain, total: npc.affinity }
}

/**
 * 交谈 — 小幅提升好感度，获取信息
 */
export function interactChat(npc) {
  const personality = getPersonality(npc.personalityId)
  const roll = Math.random()
  if (roll < personality.chatBonus * 0.6) {
    const gain = Math.floor(2 + Math.random() * 3)
    npc.affinity = Math.min(100, npc.affinity + gain)
    npc.lastInteraction = Date.now()
    return { success: true, gain, message: `${npc.name}与你相谈甚欢。` }
  }
  npc.lastInteraction = Date.now()
  return { success: true, gain: 0, message: `${npc.name}对你爱答不理。` }
}

/**
 * 切磋 — 消耗修为，获得战斗经验
 */
export function interactDuel(npc, playerRealmIndex) {
  const personality = getPersonality(npc.personalityId)
  if (Math.random() > personality.duelChance) {
    return { success: false, reason: `${npc.name}拒绝了你的切磋邀请。` }
  }

  const realmDiff = npc.realmIndex - playerRealmIndex
  const winChance = 0.5 + realmDiff * -0.15
  const win = Math.random() < winChance

  if (win) {
    const expGain = 50 * (npc.realmIndex + 1)
    npc.affinity = Math.min(100, npc.affinity + 3)
    npc.lastInteraction = Date.now()
    return { success: true, win: true, expGain, message: `你击败了${npc.name}，修为有所领悟。` }
  } else {
    npc.affinity = Math.min(100, npc.affinity + 1)
    npc.lastInteraction = Date.now()
    return { success: true, win: false, expGain: 10, message: `你输给了${npc.name}，但也有所收获。` }
  }
}

/**
 * 双修 — 前置条件检查 + 执行
 */
export function interactDualCultivate(npc) {
  if (npc.affinity < 80) {
    return { success: false, reason: '好感度不足80，无法双修。' }
  }
  if (!npc.canDualCultivate && !npc.isDaoCompanion) {
    return { success: false, reason: '对方尚未同意双修。' }
  }

  const speedBonus = npc.isDaoCompanion ? 0.5 : 0.3  // 道侣50%，普通30%
  const duration = 300 // 5分钟

  // 30% 概率怀孕（仅道侣且未怀孕时）
  let pregnant = false
  if (npc.isDaoCompanion && !npc.pregnant && Math.random() < 0.3) {
    pregnant = true
    npc.pregnant = true
    npc.pregnantTime = Date.now()
  }

  npc.lastInteraction = Date.now()
  return {
    success: true,
    speedBonus,
    duration,
    pregnant,
    message: pregnant
      ? `双修成功！修炼速度+${(speedBonus * 100).toFixed(0)}%，持续5分钟。${npc.name}似乎有了身孕...`
      : `双修成功！修炼速度+${(speedBonus * 100).toFixed(0)}%，持续5分钟。`,
  }
}

/**
 * 结缘 — 成为道侣
 */
export function interactBond(npc) {
  if (npc.affinity < 95) {
    return { success: false, reason: '好感度不足95，无法结缘。' }
  }
  if (npc.isDaoCompanion) {
    return { success: false, reason: '已经是道侣了。' }
  }

  npc.isDaoCompanion = true
  npc.canDualCultivate = true
  npc.affinity = 100
  npc.lastInteraction = Date.now()
  return { success: true, message: `你与${npc.name}结为道侣！从此双修加成提升至50%。` }
}

/**
 * 子嗣生成
 */
export function generateChild(parentNpc, playerRealmIndex) {
  const surname = parentNpc.name.charAt(0)
  const name = NAMES[Math.floor(Math.random() * NAMES.length)]

  const rootTypes = ['metal', 'wood', 'water', 'fire', 'earth']
  const root = rootTypes[Math.floor(Math.random() * rootTypes.length)]

  return {
    id: `child_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    name: surname + name,
    rootId: root,
    parentId: parentNpc.id,
    bornTime: Date.now(),
    growthStage: 0, // 0:婴儿 1:少年 2:成年
    talent: Math.random() * 0.5 + 0.5, // 天赋 0.5-1.0
  }
}
