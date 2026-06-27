/**
 * 数值公式 — 修为产出、突破概率、炼丹效率等
 */

import { REALMS } from './realms.js'

/**
 * 炼丹配方
 */
export const ALCHEMY_RECIPES = [
  {
    id: 'basic_pill',
    name: '聚气丹',
    desc: '最基础的修炼丹药',
    materialCost: 5,
    stoneCost: 50,
    duration: 30000, // 30秒
    pillCount: 1,
    expGain: 10,
    minLevel: 1,
  },
  {
    id: 'mid_pill',
    name: '筑基丹',
    desc: '辅助突破的珍贵丹药',
    materialCost: 20,
    stoneCost: 200,
    duration: 120000, // 2分钟
    pillCount: 2,
    expGain: 30,
    minLevel: 3,
  },
  {
    id: 'high_pill',
    name: '凝丹散',
    desc: '结丹期修士常用的丹药',
    materialCost: 80,
    stoneCost: 1000,
    duration: 300000, // 5分钟
    pillCount: 5,
    expGain: 80,
    minLevel: 5,
  },
  {
    id: 'top_pill',
    name: '破境丹',
    desc: '传说中能提升突破概率的神丹',
    materialCost: 300,
    stoneCost: 5000,
    duration: 600000, // 10分钟
    pillCount: 3,
    expGain: 200,
    minLevel: 8,
  },
]

/**
 * 秘境配置
 */
export const DUNGEONS = [
  { id: 'forest', name: '幽暗森林', desc: '灵气稀薄的普通森林', minRealm: 0, stoneCost: 10, matPerTick: 1 },
  { id: 'cave', name: '灵石洞窟', desc: '蕴含丰富灵石的地下洞窟', minRealm: 1, stoneCost: 50, matPerTick: 3 },
  { id: 'ruins', name: '上古遗迹', desc: '远古修士留下的修炼遗迹', minRealm: 2, stoneCost: 200, matPerTick: 8 },
  { id: 'abyss', name: '万魔深渊', desc: '魔气弥漫的危险深渊', minRealm: 3, stoneCost: 1000, matPerTick: 20 },
  { id: 'heaven', name: '天界碎片', desc: '从天界坠落的空间碎片', minRealm: 4, stoneCost: 5000, matPerTick: 50 },
]

/**
 * 获取可用的炼丹配方
 */
export function getAvailableRecipes(alchemyLevel) {
  return ALCHEMY_RECIPES.filter(r => alchemyLevel >= r.minLevel)
}

/**
 * 获取当前可用秘境
 */
export function getAvailableDungeons(realmIndex) {
  return DUNGEONS.filter(d => realmIndex >= d.minRealm)
}
