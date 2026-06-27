<template>
  <div class="companion-panel">
    <div class="panel-title">💕 道侣系统</div>
    <div class="panel-subtitle">双修问道，子嗣传承</div>

    <!-- 道侣信息 -->
    <div v-if="daoCompanion" class="companion-card">
      <div class="companion-header">
        <span class="companion-icon">💕</span>
        <span class="companion-name">{{ daoCompanion.name }}</span>
        <span class="companion-gender">{{ daoCompanion.gender === 'male' ? '♂' : '♀' }}</span>
      </div>
      <div class="companion-info">
        <span>境界：{{ getRealmName(daoCompanion.realmIndex) }}</span>
        <span>好感：{{ daoCompanion.affinity }}</span>
      </div>

      <!-- 双修状态 -->
      <div class="dual-section">
        <div v-if="isDualActive" class="dual-active">
          <div class="dual-icon">💕</div>
          <div class="dual-text">双修中 · 修炼速度+{{ (state.dualCultivateBonus * 100).toFixed(0) }}%</div>
          <div class="dual-time">剩余 {{ dualTimeLeft }}秒</div>
        </div>
        <div v-else class="dual-btn" :class="{ disabled: isOnCooldown }" @click="onDualCultivate">
          <span class="btn-icon">💕</span>
          <span class="btn-text">{{ isOnCooldown ? `冷却中 ${cooldownLeft}秒` : '开始双修' }}</span>
        </div>
      </div>

      <!-- 怀孕状态 -->
      <div v-if="daoCompanion.pregnant" class="pregnant-status">
        <div class="pregnant-icon">🤰</div>
        <div class="pregnant-text">{{ daoCompanion.name }}有孕在身</div>
        <div class="progress-bar">
          <div class="progress-fill pregnant" :style="{ width: pregnancyProgress + '%' }"></div>
        </div>
        <div class="pregnant-time">预计 {{ pregnancyTimeLeft }}秒后生产</div>
      </div>

      <!-- 子嗣 -->
      <div v-if="state.children.length" class="children-section">
        <div class="section-title">子嗣 ({{ state.children.length }})</div>
        <div v-for="child in state.children" :key="child.id" class="child-card">
          <div class="child-header">
            <span class="child-icon">👶</span>
            <span class="child-name">{{ child.name }}</span>
            <span class="child-stage">{{ getStageName(child.growthStage) }}</span>
          </div>
          <div class="child-info">
            <span>天赋：{{ (child.talent * 100).toFixed(0) }}%</span>
            <span>加成：+{{ (getChildBonus(child) * 100).toFixed(0) }}% 修炼速度</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: getChildProgress(child) + '%' }"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 无道侣 -->
    <div v-else class="no-companion">
      <div class="no-icon">💕</div>
      <div class="no-text">尚未结缘</div>
      <div class="no-hint">在修仙界中寻找心仪的道侣吧</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, dualCultivateNpc } from '../game/state.js'
import { REALMS } from '../game/realms.js'
import { getDualCultivateBonus, isDualCultivateOnCooldown, getDualCultivateCooldownRemaining, getChildCultivationBonus, CHILD_STAGES } from '../game/companion.js'

const daoCompanion = computed(() => {
  return state.npcs.find(n => n.isDaoCompanion)
})

const isDualActive = computed(() => state.dualCultivateEndTime > Date.now())
const dualTimeLeft = computed(() => {
  if (!isDualActive.value) return 0
  return Math.ceil((state.dualCultivateEndTime - Date.now()) / 1000)
})

const pregnancyProgress = computed(() => {
  if (!daoCompanion.value?.pregnant) return 0
  const elapsed = Date.now() - daoCompanion.value.pregnantTime
  return Math.min(100, (elapsed / 300000) * 100) // 5 minutes
})

const pregnancyTimeLeft = computed(() => {
  if (!daoCompanion.value?.pregnant) return 0
  const elapsed = Date.now() - daoCompanion.value.pregnantTime
  return Math.max(0, Math.ceil((300000 - elapsed) / 1000))
})

const isOnCooldown = computed(() => {
  return isDualCultivateOnCooldown(state.lastDualTime)
})

const cooldownLeft = computed(() => {
  return getDualCultivateCooldownRemaining(state.lastDualTime)
})

function getRealmName(index) {
  return REALMS[index]?.name || '未知'
}

function getStageName(stage) {
  return CHILD_STAGES[stage]?.name || '未知'
}

function getChildBonus(child) {
  return getChildCultivationBonus(child)
}

function getChildProgress(child) {
  if (child.growthStage >= CHILD_STAGES.length - 1) return 100
  const elapsed = Date.now() - (child.stageStartTime || child.bornTime)
  const duration = CHILD_STAGES[child.growthStage].duration * 1000
  return Math.min(100, (elapsed / duration) * 100)
}

function onDualCultivate() {
  if (!daoCompanion.value || isOnCooldown.value) return
  dualCultivateNpc(daoCompanion.value.id)
}
</script>

<style scoped>
.companion-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.panel-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
  text-align: center;
}

.panel-subtitle {
  font-size: 11px;
  color: var(--text-dim);
  text-align: center;
}

.companion-card {
  background: linear-gradient(135deg, var(--bg-card), rgba(42, 20, 30, 0.8));
  border: 1px solid var(--danger);
  border-radius: 12px;
  padding: 16px;
}

.companion-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.companion-icon { font-size: 24px; }
.companion-name { font-size: 18px; font-weight: bold; color: var(--danger); }
.companion-gender { font-size: 14px; color: var(--text-dim); }

.companion-info {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 12px;
}

.dual-section {
  margin-bottom: 12px;
}

.dual-active {
  background: rgba(208, 72, 72, 0.1);
  border: 1px solid var(--danger);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
}

.dual-icon { font-size: 24px; margin-bottom: 4px; }
.dual-text { font-size: 14px; color: var(--danger); font-weight: bold; }
.dual-time { font-size: 11px; color: var(--text-dim); }

.dual-btn {
  background: linear-gradient(135deg, var(--danger), #a03030);
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.dual-btn.disabled {
  background: var(--bg-ink-light);
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon { font-size: 18px; }
.btn-text { font-size: 14px; color: #fff; font-weight: bold; }

.section-title {
  font-size: 13px;
  color: var(--primary);
  margin-bottom: 8px;
}

.pregnant-status {
  background: rgba(239, 83, 80, 0.1);
  border: 1px solid var(--danger);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  text-align: center;
}

.pregnant-icon { font-size: 24px; margin-bottom: 4px; }
.pregnant-text { font-size: 14px; color: var(--danger); font-weight: bold; margin-bottom: 8px; }
.pregnant-time { font-size: 11px; color: var(--text-dim); margin-top: 4px; }

.progress-fill.pregnant {
  background: linear-gradient(90deg, var(--danger), #ff8a80);
}

.children-section {
  border-top: 1px solid var(--border-ink);
  padding-top: 12px;
}

.child-card {
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
  margin-bottom: 8px;
}

.child-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.child-icon { font-size: 16px; }
.child-name { font-size: 14px; font-weight: bold; color: var(--text-ink); }
.child-stage { font-size: 11px; color: var(--primary); }

.child-info {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.progress-bar {
  height: 6px;
  background: var(--bg-ink);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--jade);
  border-radius: 3px;
  transition: width 1s linear;
}

.no-companion {
  text-align: center;
  padding: 40px 20px;
}

.no-icon { font-size: 48px; margin-bottom: 12px; opacity: 0.3; }
.no-text { font-size: 16px; color: var(--text-dim); margin-bottom: 8px; }
.no-hint { font-size: 12px; color: var(--text-dim); }
</style>
