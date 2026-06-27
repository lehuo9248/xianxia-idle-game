/**
 * 道侣系统增强 — 双修、共同修炼、子嗣培养
 */

// 双修加成配置
export const DUAL_CULTIVATE_CONFIG = {
  baseBonus: 0.3,           // 基础双修加成 30%
  companionBonus: 0.5,      // 道侣双修加成 50%
  duration: 300,            // 持续时间 5分钟 (300秒)
  cooldown: 180,            // 冷却时间 3分钟
  pregnancyChance: 0.3,     // 怀孕概率 30%
  pregnancyDuration: 300,   // 怀孕时长 5分钟
}

// 子嗣培养阶段
export const CHILD_STAGES = [
  { stage: 0, name: '婴儿', duration: 300, bonus: 0 },      // 5分钟
  { stage: 1, name: '幼童', duration: 600, bonus: 0.1 },    // 10分钟
  { stage: 2, name: '少年', duration: 1200, bonus: 0.2 },   // 20分钟
  { stage: 3, name: '青年', duration: 2400, bonus: 0.3 },   // 40分钟
  { stage: 4, name: '成年', duration: 0, bonus: 0.5 },      // 最终阶段
]

// 子嗣修炼加成
export const CHILD_CULTIVATION_BONUS = {
  0: 0,      // 婴儿无加成
  1: 0.05,   // 幼童 +5%
  2: 0.1,    // 少年 +10%
  3: 0.15,   // 青年 +15%
  4: 0.2,    // 成年 +20%
}

/**
 * 计算双修加成
 */
export function getDualCultivateBonus(isCompanion) {
  return isCompanion ? DUAL_CULTIVATE_CONFIG.companionBonus : DUAL_CULTIVATE_CONFIG.baseBonus
}

/**
 * 检查双修冷却
 */
export function isDualCultivateOnCooldown(lastDualTime) {
  if (!lastDualTime) return false
  return Date.now() - lastDualTime < DUAL_CULTIVATE_CONFIG.cooldown * 1000
}

/**
 * 获取双修冷却剩余时间（秒）
 */
export function getDualCultivateCooldownRemaining(lastDualTime) {
  if (!lastDualTime) return 0
  const elapsed = Date.now() - lastDualTime
  const remaining = DUAL_CULTIVATE_CONFIG.cooldown * 1000 - elapsed
  return Math.max(0, Math.ceil(remaining / 1000))
}

/**
 * 更新子嗣成长阶段
 */
export function updateChildStage(child) {
  if (child.growthStage >= CHILD_STAGES.length - 1) return child

  const now = Date.now()
  const elapsed = now - child.stageStartTime
  const currentStage = CHILD_STAGES[child.growthStage]

  if (elapsed >= currentStage.duration * 1000) {
    child.growthStage++
    child.stageStartTime = now
    child.talent = Math.min(1.0, child.talent + CHILD_STAGES[child.growthStage].bonus)
  }

  return child
}

/**
 * 计算子嗣修炼加成
 */
export function getChildCultivationBonus(child) {
  return CHILD_CULTIVATION_BONUS[child.growthStage] || 0
}

/**
 * 检查怀孕是否完成
 */
export function isPregnancyComplete(npc) {
  if (!npc.pregnant || !npc.pregnantTime) return false
  return Date.now() - npc.pregnantTime >= DUAL_CULTIVATE_CONFIG.pregnancyDuration * 1000
}

/**
 * 获取怀孕进度百分比
 */
export function getPregnancyProgress(npc) {
  if (!npc.pregnant || !npc.pregnantTime) return 0
  const elapsed = Date.now() - npc.pregnantTime
  return Math.min(100, (elapsed / (DUAL_CULTIVATE_CONFIG.pregnancyDuration * 1000)) * 100)
}
