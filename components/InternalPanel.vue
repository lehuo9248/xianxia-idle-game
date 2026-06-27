<template>
  <div class="internal-panel">
    <div class="panel-title">内修功法</div>
    <div class="panel-subtitle">消耗修为提升属性，与境界突破形成抉择</div>

    <!-- 当前修为 -->
    <div class="exp-display">
      <span class="exp-label">可用修为</span>
      <span class="exp-value">{{ formatNumber(state.exp) }}</span>
    </div>

    <!-- 内修技能列表 -->
    <div
      v-for="skill in availableSkills"
      :key="skill.id"
      class="skill-row"
      :class="{ maxed: (state.internalLevels[skill.id] || 0) >= skill.maxLevel }"
    >
      <span class="skill-icon">{{ skill.icon }}</span>
      <span class="skill-name">{{ skill.name }}</span>
      <span class="skill-level">Lv.{{ state.internalLevels[skill.id] || 0 }}/{{ skill.maxLevel }}</span>
      <span class="skill-effect">{{ getEffectText(skill) }}</span>
      <div
        class="upgrade-btn"
        :class="{ disabled: !canUpgrade(skill) }"
        @click="onUpgrade(skill.id)"
      >
        升级
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, upgradeInternal, formatNumber } from '../game/state.js'
import { INTERNAL_SKILLS, getInternalUpgradeCost, getInternalBonus } from '../game/internalCultivation.js'

const availableSkills = computed(() => {
  return INTERNAL_SKILLS.filter(s => state.realmIndex >= s.minRealm)
})

function canUpgrade(skill) {
  const level = state.internalLevels[skill.id] || 0
  if (level >= skill.maxLevel) return false
  return state.exp >= getInternalUpgradeCost(skill.id, level)
}

function onUpgrade(skillId) {
  upgradeInternal(skillId)
}

function getEffectText(skill) {
  const level = state.internalLevels[skill.id] || 0
  const bonus = getInternalBonus(skill.id, level)
  if (['critRate', 'dodgeRate', 'cultivationSpeed', 'expBonus', 'stoneBonus'].includes(skill.stat)) {
    return `+${(bonus * 100).toFixed(0)}%`
  }
  return `+${Math.floor(bonus)}`
}
</script>

<style scoped>
.internal-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.panel-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
  text-align: center;
}

.panel-subtitle {
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
}

.exp-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--primary);
  border-radius: 8px;
  padding: 10px;
}

.exp-label {
  font-size: 12px;
  color: var(--text-dim);
}

.exp-value {
  font-size: 16px;
  font-weight: bold;
  color: var(--primary);
}

/* 技能行 - 横向排布 */
.skill-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
}

.skill-row.maxed {
  border-color: var(--jade);
  opacity: 0.7;
}

.skill-icon {
  font-size: 18px;
  flex-shrink: 0;
}

.skill-name {
  font-size: 13px;
  font-weight: bold;
  color: var(--text-ink);
  flex: 1;
  min-width: 0;
}

.skill-level {
  font-size: 11px;
  color: var(--text-dim);
  flex-shrink: 0;
}

.skill-effect {
  font-size: 12px;
  color: var(--jade);
  flex-shrink: 0;
  min-width: 50px;
  text-align: right;
}

.upgrade-btn {
  padding: 5px 12px;
  border-radius: 6px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
  font-size: 11px;
  font-weight: bold;
  cursor: pointer;
  flex-shrink: 0;
}

.upgrade-btn.disabled {
  background: var(--bg-ink-light);
  color: var(--text-dim);
  cursor: not-allowed;
}
</style>
