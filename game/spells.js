/**
 * 法术系统 — 六系法术，攻击特效（每系10级，共60种）
 */

export const SPELLS = [
  // ==================== 火系 ====================
  { id: 'fire_1', name: '火球术', element: 'fire', icon: '🔥', level: 1, damage: 10, chance: 0.15, cost: 200, minRealm: 0, desc: '召唤火球攻击敌人' },
  { id: 'fire_2', name: '烈焰斩', element: 'fire', icon: '🔥', level: 2, damage: 30, chance: 0.12, cost: 1000, minRealm: 1, desc: '烈焰附着武器斩击' },
  { id: 'fire_3', name: '焚天术', element: 'fire', icon: '🔥', level: 3, damage: 80, chance: 0.10, cost: 5000, minRealm: 2, desc: '焚天烈焰从天而降' },
  { id: 'fire_4', name: '九幽魔火', element: 'fire', icon: '🔥', level: 4, damage: 200, chance: 0.08, cost: 30000, minRealm: 3, desc: '来自九幽的魔火' },
  { id: 'fire_5', name: '三昧真火', element: 'fire', icon: '🔥', level: 5, damage: 500, chance: 0.06, cost: 200000, minRealm: 4, desc: '三昧真火焚烧万物' },
  { id: 'fire_6', name: '南明离火', element: 'fire', icon: '🔥', level: 6, damage: 1200, chance: 0.05, cost: 1000000, minRealm: 5, desc: '南方离火，净化一切' },
  { id: 'fire_7', name: '太阳真火', element: 'fire', icon: '🔥', level: 7, damage: 3000, chance: 0.04, cost: 5000000, minRealm: 6, desc: '太阳真火，焚烧天地' },
  { id: 'fire_8', name: '混沌之火', element: 'fire', icon: '🔥', level: 8, damage: 8000, chance: 0.03, cost: 25000000, minRealm: 7, desc: '混沌之火，毁灭万物' },
  { id: 'fire_9', name: '业火红莲', element: 'fire', icon: '🔥', level: 9, damage: 20000, chance: 0.02, cost: 100000000, minRealm: 8, desc: '业火红莲，焚烧罪孽' },
  { id: 'fire_10', name: '焚天煮海', element: 'fire', icon: '🔥', level: 10, damage: 50000, chance: 0.02, cost: 500000000, minRealm: 9, desc: '焚天煮海，天地为炉' },

  // ==================== 水系 ====================
  { id: 'water_1', name: '水箭术', element: 'water', icon: '💧', level: 1, damage: 8, chance: 0.18, cost: 200, minRealm: 0, desc: '凝水成箭射击敌人' },
  { id: 'water_2', name: '寒冰诀', element: 'water', icon: '💧', level: 2, damage: 25, chance: 0.15, cost: 1000, minRealm: 1, desc: '寒气入体冻结敌人' },
  { id: 'water_3', name: '玄冰风暴', element: 'water', icon: '💧', level: 3, damage: 70, chance: 0.12, cost: 5000, minRealm: 2, desc: '冰风暴席卷战场' },
  { id: 'water_4', name: '天河倒灌', element: 'water', icon: '💧', level: 4, damage: 180, chance: 0.10, cost: 30000, minRealm: 3, desc: '天河之水倾泻而下' },
  { id: 'water_5', name: '太阴真水', element: 'water', icon: '💧', level: 5, damage: 450, chance: 0.08, cost: 200000, minRealm: 4, desc: '太阴真水腐蚀万物' },
  { id: 'water_6', name: '玄冥真水', element: 'water', icon: '💧', level: 6, damage: 1100, chance: 0.07, cost: 1000000, minRealm: 5, desc: '玄冥真水，冻结时空' },
  { id: 'water_7', name: '天一真水', element: 'water', icon: '💧', level: 7, damage: 2800, chance: 0.05, cost: 5000000, minRealm: 6, desc: '天一真水，万物之源' },
  { id: 'water_8', name: '北冥玄水', element: 'water', icon: '💧', level: 8, damage: 7000, chance: 0.04, cost: 25000000, minRealm: 7, desc: '北冥玄水，吞噬一切' },
  { id: 'water_9', name: '弱水三千', element: 'water', icon: '💧', level: 9, damage: 18000, chance: 0.03, cost: 100000000, minRealm: 8, desc: '弱水三千，鹅毛不浮' },
  { id: 'water_10', name: '四海归一', element: 'water', icon: '💧', level: 10, damage: 45000, chance: 0.02, cost: 500000000, minRealm: 9, desc: '四海归一，水淹天地' },

  // ==================== 木系 ====================
  { id: 'wood_1', name: '藤蔓术', element: 'wood', icon: '🌿', level: 1, damage: 6, chance: 0.20, cost: 200, minRealm: 0, desc: '召唤藤蔓缠绕敌人' },
  { id: 'wood_2', name: '万木归春', element: 'wood', icon: '🌿', level: 2, damage: 20, chance: 0.18, cost: 1000, minRealm: 1, desc: '万木复苏攻击敌人' },
  { id: 'wood_3', name: '枯木逢春', element: 'wood', icon: '🌿', level: 3, damage: 60, chance: 0.15, cost: 5000, minRealm: 2, desc: '枯木重生化为攻击' },
  { id: 'wood_4', name: '建木通天', element: 'wood', icon: '🌿', level: 4, damage: 160, chance: 0.12, cost: 30000, minRealm: 3, desc: '建木之力贯穿天地' },
  { id: 'wood_5', name: '世界树', element: 'wood', icon: '🌿', level: 5, damage: 400, chance: 0.10, cost: 200000, minRealm: 4, desc: '世界树降临碾压一切' },
  { id: 'wood_6', name: '生命之树', element: 'wood', icon: '🌿', level: 6, damage: 1000, chance: 0.08, cost: 1000000, minRealm: 5, desc: '生命之树，生生不息' },
  { id: 'wood_7', name: '扶桑神木', element: 'wood', icon: '🌿', level: 7, damage: 2500, chance: 0.06, cost: 5000000, minRealm: 6, desc: '扶桑神木，太阳栖息' },
  { id: 'wood_8', name: '通天建木', element: 'wood', icon: '🌿', level: 8, damage: 6000, chance: 0.05, cost: 25000000, minRealm: 7, desc: '通天建木，连接天地' },
  { id: 'wood_9', name: '菩提古树', element: 'wood', icon: '🌿', level: 9, damage: 15000, chance: 0.04, cost: 100000000, minRealm: 8, desc: '菩提古树，悟道之源' },
  { id: 'wood_10', name: '世界之树', element: 'wood', icon: '🌿', level: 10, damage: 40000, chance: 0.03, cost: 500000000, minRealm: 9, desc: '世界之树，支撑天地' },

  // ==================== 金系 ====================
  { id: 'metal_1', name: '金刃术', element: 'metal', icon: '⚔️', level: 1, damage: 12, chance: 0.12, cost: 200, minRealm: 0, desc: '凝气成金刃斩击' },
  { id: 'metal_2', name: '万剑归宗', element: 'metal', icon: '⚔️', level: 2, damage: 35, chance: 0.10, cost: 1000, minRealm: 1, desc: '万剑齐发' },
  { id: 'metal_3', name: '天罡剑阵', element: 'metal', icon: '⚔️', level: 3, damage: 90, chance: 0.08, cost: 5000, minRealm: 2, desc: '天罡剑阵困杀敌人' },
  { id: 'metal_4', name: '诛仙剑', element: 'metal', icon: '⚔️', level: 4, damage: 220, chance: 0.06, cost: 30000, minRealm: 3, desc: '诛仙剑出鞘' },
  { id: 'metal_5', name: '开天剑气', element: 'metal', icon: '⚔️', level: 5, damage: 550, chance: 0.05, cost: 200000, minRealm: 4, desc: '开天辟地之剑' },
  { id: 'metal_6', name: '庚金剑气', element: 'metal', icon: '⚔️', level: 6, damage: 1300, chance: 0.04, cost: 1000000, minRealm: 5, desc: '庚金剑气，锐不可当' },
  { id: 'metal_7', name: '白虎杀伐', element: 'metal', icon: '⚔️', level: 7, damage: 3200, chance: 0.03, cost: 5000000, minRealm: 6, desc: '白虎杀伐，金气冲天' },
  { id: 'metal_8', name: '诛仙四剑', element: 'metal', icon: '⚔️', level: 8, damage: 8000, chance: 0.03, cost: 25000000, minRealm: 7, desc: '诛仙四剑，杀伐无双' },
  { id: 'metal_9', name: '斩仙飞刀', element: 'metal', icon: '⚔️', level: 9, damage: 20000, chance: 0.02, cost: 100000000, minRealm: 8, desc: '斩仙飞刀，仙神皆斩' },
  { id: 'metal_10', name: '万剑归一', element: 'metal', icon: '⚔️', level: 10, damage: 50000, chance: 0.02, cost: 500000000, minRealm: 9, desc: '万剑归一，剑道通神' },

  // ==================== 土系 ====================
  { id: 'earth_1', name: '土盾术', element: 'earth', icon: '🏔️', level: 1, damage: 5, chance: 0.22, cost: 200, minRealm: 0, desc: '土盾反弹伤害' },
  { id: 'earth_2', name: '地裂术', element: 'earth', icon: '🏔️', level: 2, damage: 22, chance: 0.18, cost: 1000, minRealm: 1, desc: '大地开裂吞噬敌人' },
  { id: 'earth_3', name: '山崩地裂', element: 'earth', icon: '🏔️', level: 3, damage: 65, chance: 0.15, cost: 5000, minRealm: 2, desc: '山崩地裂之威' },
  { id: 'earth_4', name: '须弥山', element: 'earth', icon: '🏔️', level: 4, damage: 170, chance: 0.12, cost: 30000, minRealm: 3, desc: '须弥山镇压敌人' },
  { id: 'earth_5', name: '大地母气', element: 'earth', icon: '🏔️', level: 5, damage: 420, chance: 0.10, cost: 200000, minRealm: 4, desc: '大地母气碾碎一切' },
  { id: 'earth_6', name: '五岳镇压', element: 'earth', icon: '🏔️', level: 6, damage: 1000, chance: 0.08, cost: 1000000, minRealm: 5, desc: '五岳之力镇压四方' },
  { id: 'earth_7', name: '地脉之力', element: 'earth', icon: '🏔️', level: 7, damage: 2500, chance: 0.06, cost: 5000000, minRealm: 6, desc: '地脉之力，无穷无尽' },
  { id: 'earth_8', name: '坤元大阵', element: 'earth', icon: '🏔️', level: 8, damage: 6000, chance: 0.05, cost: 25000000, minRealm: 7, desc: '坤元大阵，厚德载物' },
  { id: 'earth_9', name: '大地之怒', element: 'earth', icon: '🏔️', level: 9, damage: 15000, chance: 0.04, cost: 100000000, minRealm: 8, desc: '大地之怒，山河变色' },
  { id: 'earth_10', name: '开天辟地', element: 'earth', icon: '🏔️', level: 10, damage: 40000, chance: 0.03, cost: 500000000, minRealm: 9, desc: '开天辟地，重塑乾坤' },

  // ==================== 雷系 ====================
  { id: 'thunder_1', name: '雷击术', element: 'thunder', icon: '⚡', level: 1, damage: 15, chance: 0.10, cost: 500, minRealm: 0, desc: '天降雷霆劈击敌人' },
  { id: 'thunder_2', name: '五雷正法', element: 'thunder', icon: '⚡', level: 2, damage: 45, chance: 0.08, cost: 2000, minRealm: 1, desc: '五雷轰顶' },
  { id: 'thunder_3', name: '紫霄神雷', element: 'thunder', icon: '⚡', level: 3, damage: 120, chance: 0.06, cost: 10000, minRealm: 2, desc: '紫霄神雷从天而降' },
  { id: 'thunder_4', name: '天劫之雷', element: 'thunder', icon: '⚡', level: 4, damage: 300, chance: 0.05, cost: 50000, minRealm: 3, desc: '引动天劫之力' },
  { id: 'thunder_5', name: '混沌神雷', element: 'thunder', icon: '⚡', level: 5, damage: 800, chance: 0.04, cost: 300000, minRealm: 4, desc: '混沌初开之雷' },
  { id: 'thunder_6', name: '都天神雷', element: 'thunder', icon: '⚡', level: 6, damage: 2000, chance: 0.03, cost: 1500000, minRealm: 5, desc: '都天神雷，毁灭万物' },
  { id: 'thunder_7', name: '紫霄雷劫', element: 'thunder', icon: '⚡', level: 7, damage: 5000, chance: 0.03, cost: 8000000, minRealm: 6, desc: '紫霄雷劫，天道之怒' },
  { id: 'thunder_8', name: '九天雷罚', element: 'thunder', icon: '⚡', level: 8, damage: 12000, chance: 0.02, cost: 40000000, minRealm: 7, desc: '九天雷罚，代天行道' },
  { id: 'thunder_9', name: '灭世雷劫', element: 'thunder', icon: '⚡', level: 9, damage: 30000, chance: 0.02, cost: 200000000, minRealm: 8, desc: '灭世雷劫，天地毁灭' },
  { id: 'thunder_10', name: '鸿蒙紫雷', element: 'thunder', icon: '⚡', level: 10, damage: 80000, chance: 0.01, cost: 1000000000, minRealm: 9, desc: '鸿蒙紫雷，开天之力' },
]

export const ELEMENTS = [
  { id: 'fire', name: '火', icon: '🔥', color: '#ef5350' },
  { id: 'water', name: '水', icon: '💧', color: '#4fc3f7' },
  { id: 'wood', name: '木', icon: '🌿', color: '#66bb6a' },
  { id: 'metal', name: '金', icon: '⚔️', color: '#ffd54f' },
  { id: 'earth', name: '土', icon: '🏔️', color: '#8d6e63' },
  { id: 'thunder', name: '雷', icon: '⚡', color: '#ce93d8' },
]

/**
 * 获取可用法术
 */
export function getAvailableSpells(realmIndex) {
  return SPELLS.filter(s => realmIndex >= s.minRealm)
}

/**
 * 根据ID获取法术
 */
export function getSpellById(id) {
  return SPELLS.find(s => s.id === id)
}

/**
 * 计算法术总伤害（战斗时调用）
 */
export function calcSpellDamage(learnedSpellIds) {
  let totalDamage = 0
  const triggered = []

  for (const id of learnedSpellIds) {
    const spell = getSpellById(id)
    if (!spell) continue
    if (Math.random() < spell.chance) {
      totalDamage += spell.damage
      triggered.push(spell)
    }
  }

  return { totalDamage, triggered }
}
