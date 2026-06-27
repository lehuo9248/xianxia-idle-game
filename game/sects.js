/**
 * 门派系统 — 加入门派、每日任务、贡献获取
 */

export const SECTS = [
  {
    id: 'qingyun',
    name: '青云门',
    desc: '凡界大宗，剑修圣地。',
    minRealm: 0,
    techniques: ['qingxin'],
    spells: ['fire_1', 'water_1'],
    alchemyRecipes: ['basic_pill'],
    dailyTask: {
      name: '门派巡逻',
      desc: '在门派周围巡逻，驱赶妖兽。',
      duration: 300,    // 5分钟
      contribution: 20,
      stones: 50,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 200, bonus: 0.1 },
      { name: '真传弟子', minContribution: 1000, bonus: 0.2 },
      { name: '长老', minContribution: 5000, bonus: 0.3 },
    ],
  },
  {
    id: 'tianji',
    name: '天机阁',
    desc: '精通炼器之道。',
    minRealm: 0,
    techniques: ['qingxin'],
    spells: ['metal_1', 'earth_1'],
    alchemyRecipes: [],
    dailyTask: {
      name: '炼器助手',
      desc: '帮助长老炼制法器。',
      duration: 300,
      contribution: 25,
      stones: 30,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 200, bonus: 0.1 },
      { name: '真传弟子', minContribution: 1000, bonus: 0.2 },
      { name: '长老', minContribution: 5000, bonus: 0.3 },
    ],
  },
  {
    id: 'yaowang',
    name: '药王谷',
    desc: '炼丹圣地，丹方众多。',
    minRealm: 0,
    techniques: ['qingxin'],
    spells: ['wood_1'],
    alchemyRecipes: ['basic_pill', 'mid_pill'],
    dailyTask: {
      name: '采药',
      desc: '在药园采集灵草。',
      duration: 300,
      contribution: 20,
      stones: 40,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 200, bonus: 0.1 },
      { name: '真传弟子', minContribution: 1000, bonus: 0.2 },
      { name: '长老', minContribution: 5000, bonus: 0.3 },
    ],
  },
  {
    id: 'wudang',
    name: '武当派',
    desc: '道法正宗，功法深厚。',
    minRealm: 1,
    techniques: ['hunyuan', 'taiyi'],
    spells: ['water_2', 'wood_2'],
    alchemyRecipes: ['mid_pill'],
    dailyTask: {
      name: '讲道',
      desc: '为低阶弟子讲解道法。',
      duration: 600,
      contribution: 40,
      stones: 100,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 500, bonus: 0.1 },
      { name: '真传弟子', minContribution: 2000, bonus: 0.2 },
      { name: '长老', minContribution: 10000, bonus: 0.3 },
    ],
  },
  {
    id: 'shaolin',
    name: '少林寺',
    desc: '佛门圣地，肉身强横。',
    minRealm: 1,
    techniques: ['hunyuan'],
    spells: ['earth_2', 'fire_2'],
    alchemyRecipes: [],
    dailyTask: {
      name: '武僧巡山',
      desc: '守护山门安全。',
      duration: 600,
      contribution: 35,
      stones: 80,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 500, bonus: 0.1 },
      { name: '真传弟子', minContribution: 2000, bonus: 0.2 },
      { name: '长老', minContribution: 10000, bonus: 0.3 },
    ],
  },
  {
    id: 'mojiao',
    name: '魔教',
    desc: '魔道功法，威力惊人。',
    minRealm: 1,
    techniques: ['jiuyang'],
    spells: ['fire_2', 'thunder_1'],
    alchemyRecipes: ['mid_pill'],
    dailyTask: {
      name: '猎杀妖兽',
      desc: '猎杀妖兽获取魔气。',
      duration: 600,
      contribution: 50,
      stones: 120,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 500, bonus: 0.1 },
      { name: '真传弟子', minContribution: 2000, bonus: 0.2 },
      { name: '长老', minContribution: 10000, bonus: 0.3 },
    ],
  },
  {
    id: 'tiandao',
    name: '天道宗',
    desc: '修仙界第一大宗。',
    minRealm: 2,
    techniques: ['taiyi', 'bingpo'],
    spells: ['thunder_2', 'fire_3', 'water_3'],
    alchemyRecipes: ['high_pill'],
    dailyTask: {
      name: '天道试炼',
      desc: '完成天道宗的试炼任务。',
      duration: 900,
      contribution: 80,
      stones: 300,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 1000, bonus: 0.1 },
      { name: '真传弟子', minContribution: 5000, bonus: 0.2 },
      { name: '长老', minContribution: 20000, bonus: 0.3 },
    ],
  },
  {
    id: 'xuanwu',
    name: '玄武门',
    desc: '防御功法天下第一。',
    minRealm: 2,
    techniques: ['bingpo'],
    spells: ['earth_3', 'water_3'],
    alchemyRecipes: [],
    dailyTask: {
      name: '守卫山门',
      desc: '守护玄武门大阵。',
      duration: 900,
      contribution: 70,
      stones: 250,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 1000, bonus: 0.1 },
      { name: '真传弟子', minContribution: 5000, bonus: 0.2 },
      { name: '长老', minContribution: 20000, bonus: 0.3 },
    ],
  },
  {
    id: 'tianmo',
    name: '天魔宫',
    desc: '魔道至尊，攻击无双。',
    minRealm: 3,
    techniques: ['huntian'],
    spells: ['thunder_3', 'fire_4'],
    alchemyRecipes: ['top_pill'],
    dailyTask: {
      name: '魔道修行',
      desc: '在魔气浓郁之地修炼。',
      duration: 1200,
      contribution: 120,
      stones: 800,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 2000, bonus: 0.1 },
      { name: '真传弟子', minContribution: 10000, bonus: 0.2 },
      { name: '长老', minContribution: 50000, bonus: 0.3 },
    ],
  },
  {
    id: 'xiandao',
    name: '仙道盟',
    desc: '仙界下凡的传承。',
    minRealm: 4,
    techniques: ['zaohua'],
    spells: ['thunder_4', 'fire_5', 'water_5'],
    alchemyRecipes: ['top_pill'],
    dailyTask: {
      name: '仙界巡游',
      desc: '巡游仙界领地。',
      duration: 1800,
      contribution: 200,
      stones: 2000,
    },
    ranks: [
      { name: '外门弟子', minContribution: 0, bonus: 0 },
      { name: '内门弟子', minContribution: 5000, bonus: 0.1 },
      { name: '真传弟子', minContribution: 20000, bonus: 0.2 },
      { name: '长老', minContribution: 100000, bonus: 0.3 },
    ],
  },
]

/**
 * 获取可加入的门派
 */
export function getAvailableSects(realmIndex) {
  return SECTS.filter(s => realmIndex >= s.minRealm)
}

/**
 * 获取门派可学的功法
 */
export function getSectTechniques(sectId) {
  const sect = SECTS.find(s => s.id === sectId)
  return sect ? sect.techniques : []
}

/**
 * 获取门派可学的法术
 */
export function getSectSpells(sectId) {
  const sect = SECTS.find(s => s.id === sectId)
  return sect ? sect.spells : []
}

/**
 * 获取当前门派等级
 */
export function getSectRank(sectId, contribution) {
  const sect = SECTS.find(s => s.id === sectId)
  if (!sect) return null
  let currentRank = sect.ranks[0]
  for (const rank of sect.ranks) {
    if (contribution >= rank.minContribution) {
      currentRank = rank
    }
  }
  return currentRank
}
