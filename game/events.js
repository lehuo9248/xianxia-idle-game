/**
 * 机缘事件配置
 * 每个事件有：标题、描述、选项（1-2个）、结果
 */

export const EVENTS = [
  {
    id: 'herb_gather',
    title: '灵草奇遇',
    desc: '你在山涧边发现一株散发灵光的草药，叶片上凝结着露珠。',
    options: [
      { text: '小心采摘', effect: { materials: 5 }, result: '你小心翼翼地将灵草收入囊中，获得5份材料。' },
      { text: '连根拔起', effect: { materials: 12, exp: -50 }, result: '用力过猛，灵草碎裂大半，但残余灵气涌入体内，修为略有波动。' },
    ],
  },
  {
    id: 'stone_vein',
    title: '灵石矿脉',
    desc: '一处隐蔽的山洞中，你发现了一条小型灵石矿脉。',
    options: [
      { text: '开采灵石', effect: { spiritStones: 200 }, result: '你开采了片刻，获得200枚灵石。' },
      { text: '继续深入', effect: { spiritStones: 500, exp: -100 }, result: '深入矿脉时遭遇灵气紊乱，损失100修为，但找到了500枚灵石。' },
    ],
  },
  {
    id: 'elder_guidance',
    title: '前辈指点',
    desc: '一位游历的散修注意到你的修炼，愿意指点一二。',
    options: [
      { text: '虚心请教', effect: { exp: 200 }, result: '前辈指出你修炼中的疏漏，修为大增！' },
      { text: '赠送灵石以示敬意', effect: { spiritStones: -100, exp: 500 }, result: '前辈大悦，传授你一门小技巧，修为暴涨！' },
    ],
  },
  {
    id: 'beast_attack',
    title: '妖兽袭击',
    desc: '一只低阶妖兽突然出现在你的修炼之地！',
    options: [
      { text: '奋力战斗', effect: { exp: 150, materials: 3 }, result: '你击杀了妖兽，获得妖丹碎片和战斗经验。' },
      { text: '逃遁', effect: { exp: -30 }, result: '你仓皇逃窜，损失了少许修为。' },
    ],
  },
  {
    id: 'pill_recipe',
    title: '残缺丹方',
    desc: '你在一处废弃洞府中发现一张残缺的丹方。',
    options: [
      { text: '仔细研究', effect: { alchemyExp: 30 }, result: '虽然丹方残缺，但你从中领悟了炼丹心得。' },
      { text: '卖换取灵石', effect: { spiritStones: 300 }, result: '将丹方卖给坊市，换取300灵石。' },
    ],
  },
  {
    id: 'spirit_spring',
    title: '灵泉涌出',
    desc: '地面突然涌出一股灵泉，灵气浓郁得几乎凝成实质。',
    options: [
      { text: '浸泡修炼', effect: { exp: 500 }, result: '灵泉之力灌入经脉，修为突飞猛进！' },
      { text: '收集泉水', effect: { materials: 10, spiritStones: 100 }, result: '你将灵泉收集起来，获得材料和灵石。' },
    ],
  },
  {
    id: 'treasure_map',
    title: '藏宝图',
    desc: '你从一具修士遗骸上找到一张藏宝图。',
    options: [
      { text: '前往寻宝', effect: { spiritStones: 1000, exp: -200 }, result: '历经艰险找到宝藏，获得大量灵石！' },
      { text: '不冒险', effect: { spiritStones: 50 }, result: '你将藏宝图卖给商人，获得50灵石。' },
    ],
  },
  {
    id: 'enlightenment',
    title: '顿悟',
    desc: '你静坐时忽然心有所感，仿佛触摸到了天道的一丝痕迹。',
    options: [
      { text: '沉浸其中', effect: { exp: 800 }, result: '顿悟之力涌入识海，修为暴涨！' },
      { text: '记录感悟', effect: { exp: 300, alchemyExp: 20 }, result: '你将感悟记录下来，虽然修为增长较少，但对炼丹有了新领悟。' },
    ],
  },
  {
    id: 'merchant',
    title: '行商路过',
    desc: '一位灵石商人路过此地，愿意以优惠价格出售丹药。',
    options: [
      { text: '购买丹药（100灵石）', effect: { spiritStones: -100, pills: 2 }, result: '你以100灵石购得2颗丹药。' },
      { text: '不买', effect: {}, result: '你婉拒了商人，继续修炼。' },
    ],
  },
  {
    id: 'thief',
    title: '小偷光顾',
    desc: '你修炼时发现有人在偷你的灵石！',
    options: [
      { text: '追击', effect: { spiritStones: 50, exp: 100 }, result: '你追上小偷，不仅夺回灵石，还从他身上搜出不少好东西。' },
      { text: '算了', effect: { spiritStones: -30 }, result: '小偷跑了，你损失了30灵石。' },
    ],
  },
  {
    id: 'ancient_scroll',
    title: '古卷残页',
    desc: '风中飘来一页泛黄的古卷，上面记载着修炼心得。',
    options: [
      { text: '参悟古卷', effect: { exp: 400 }, result: '古卷中的修炼心得让你豁然开朗。' },
    ],
  },
  {
    id: 'spirit_fruit',
    title: '灵果成熟',
    desc: '你发现一棵灵树上结出了一枚成熟的灵果。',
    options: [
      { text: '直接服用', effect: { exp: 300, spiritStones: 50 }, result: '灵果入腹，修为和灵力都有所增长。' },
      { text: '炼制成丹', effect: { materials: 8 }, result: '你将灵果妥善保存，作为炼丹材料。' },
    ],
  },
  {
    id: 'cave_discovery',
    title: '隐秘洞府',
    desc: '你偶然发现一处被藤蔓遮蔽的洞府入口。',
    options: [
      { text: '进入探索', effect: { spiritStones: 800, materials: 5, exp: -150 }, result: '洞府中机关重重，你受伤不轻，但收获颇丰。' },
      { text: '洞口观察', effect: { spiritStones: 100 }, result: '你在洞口捡到一些散落的灵石。' },
    ],
  },
  {
    id: 'dao_heart',
    title: '心魔考验',
    desc: '修炼中你突然陷入幻境，心魔显现。',
    options: [
      { text: '正面迎战', effect: { exp: 600 }, result: '你战胜心魔，道心更加坚定，修为大进！' },
      { text: '静心化解', effect: { exp: 200 }, result: '你以静制动，心魔消散，修为略有提升。' },
    ],
  },
  {
    id: 'auction',
    title: '坊市拍卖',
    desc: '坊市正在举行拍卖会，一件修炼辅助法器正在竞拍。',
    options: [
      { text: '竞拍（500灵石）', effect: { spiritStones: -500, exp: 1000 }, result: '你拍得法器，修炼效率大增！' },
      { text: '旁观', effect: { spiritStones: 20 }, result: '你在旁边看热闹，顺手捡到20灵石。' },
    ],
  },
  // NPC 相关事件
  {
    id: 'meet_cultivator',
    title: '偶遇修士',
    desc: '山路上遇到一位独行的修士，看起来境界与你相仿。',
    options: [
      { text: '上前结交', effect: { npc: 'wander' }, result: '你主动攀谈，对方欣然接受，你们互相认识了。' },
      { text: '擦肩而过', effect: { spiritStones: 5 }, result: '你默默离去，路上捡到几枚散落的灵石。' },
    ],
  },
  {
    id: 'meet_sect_disciple',
    title: '宗门弟子',
    desc: '一位身着宗门服饰的弟子正在路边休息，看到你后微微点头。',
    options: [
      { text: '攀谈几句', effect: { npc: 'sect' }, result: '你们聊了一会儿，互相留了联络方式。' },
      { text: '点头而过', effect: {}, result: '你礼貌回应后继续赶路。' },
    ],
  },
  {
    id: 'meet_beauty',
    title: '绝色佳人',
    desc: '一位气质出众的修士出现在你面前，似乎在寻找什么。',
    options: [
      { text: '主动帮忙', effect: { npc: 'wander', spiritStones: -50 }, result: '你帮她找到了丢失的玉佩，她对你好感大增。' },
      { text: '远远观望', effect: {}, result: '你远远看了一眼便继续修炼。' },
    ],
  },
]

/**
 * 随机获取一个事件
 */
export function getRandomEvent() {
  const index = Math.floor(Math.random() * EVENTS.length)
  return EVENTS[index]
}

/**
 * 计算下次事件冷却时间（秒）
 * 范围：60-180秒
 */
export function getNextEventCooldown() {
  return 60 + Math.floor(Math.random() * 120)
}
