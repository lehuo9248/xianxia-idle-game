<template>
  <div class="cultivation-panel">
    <!-- 当前境界 -->
    <div class="realm-card">
      <div class="realm-label">当前境界</div>
      <div class="realm-name">{{ getCurrentRealmName() }}</div>
    </div>

    <!-- 修为进度条 -->
    <div class="exp-section">
      <div class="exp-header">
        <span class="exp-label">修为</span>
        <span class="exp-numbers">
          {{ formatNumber(state.exp) }} / {{ formatNumber(state.expRequired) }}
        </span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>
      <div class="speed-info">修炼速度：{{ formatNumber(getCurrentSpeed()) }} 修为/秒</div>
    </div>

    <!-- 突破按钮 -->
    <div class="breakthrough-section">
      <div
        class="breakthrough-btn"
        :class="{ disabled: !canBreakthrough, success: canBreakthrough }"
        @click="onBreakthrough"
      >
        <span class="btn-text">突破</span>
        <span class="btn-cost" v-if="!canBreakthrough && state.exp >= state.expRequired">
          需要 {{ breakthroughPillName }} ×1
        </span>
      </div>
      <div class="breakthrough-rate">
        突破成功率：{{ (breakthroughChance * 100).toFixed(0) }}%
      </div>
      <div class="pill-info">
        <span class="pill-name">{{ breakthroughPillName }}</span>
        <span class="pill-count">持有：{{ breakthroughPillCount }} 颗</span>
      </div>
      <div class="pill-hint" v-if="breakthroughPillCount > 0">
        每颗 +{{ (breakthroughPillBonus * 100).toFixed(0) }}% 成功率
      </div>
    </div>

    <!-- 突破结果弹窗 -->
    <div v-if="breakthroughResult" class="modal-mask" @click="breakthroughResult = null">
      <div class="modal-box" @click.stop>
        <div class="modal-title" :class="breakthroughResult.success ? 'success' : 'fail'">
          {{ breakthroughResult.success ? '突破成功！' : '突破失败' }}
        </div>
        <div class="modal-desc" v-if="breakthroughResult.success">
          恭喜！你已踏入 {{ breakthroughResult.realmName }}
          <template v-if="breakthroughResult.newFeature">
            ，解锁了新功能！
          </template>
        </div>
        <div class="modal-desc" v-else>
          {{ breakthroughResult.reason }}
          <template v-if="breakthroughResult.lostExp">
            ，损失 {{ formatNumber(breakthroughResult.lostExp) }} 修为
          </template>
        </div>
        <div class="modal-btn" @click="breakthroughResult = null">
          <span>确定</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  state,
  getCurrentRealmName,
  getCurrentSpeed,
  getExpProgress,
  attemptBreakthrough,
  getBreakthroughPillCount,
  formatNumber,
} from '../game/state.js'
import { getBreakthroughChance, getBreakthroughPillId, getBreakthroughMaxPills } from '../game/realms.js'
import { getBreakthroughPill } from '../game/breakthroughPills.js'

const breakthroughResult = ref(null)

const progressPercent = computed(() => {
  return (getExpProgress() * 100).toFixed(1)
})

const breakthroughPillId = computed(() => getBreakthroughPillId(state.realmIndex))
const breakthroughPill = computed(() => getBreakthroughPill(breakthroughPillId.value))
const breakthroughPillName = computed(() => breakthroughPill.value?.name || '突破丹')
const breakthroughPillCount = computed(() => getBreakthroughPillCount(breakthroughPillId.value))
const breakthroughPillBonus = computed(() => breakthroughPill.value?.pillBonus || 0)

const canBreakthrough = computed(() => {
  return state.exp >= state.expRequired && breakthroughPillCount.value > 0
})

const breakthroughChance = computed(() => {
  return getBreakthroughChance(state.realmIndex, breakthroughPillCount.value)
})

function onBreakthrough() {
  if (!canBreakthrough.value) return
  const result = attemptBreakthrough()
  breakthroughResult.value = result
}
</script>

<style scoped>
.cultivation-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 境界卡片 */
.realm-card {
  background: linear-gradient(135deg, var(--bg-card), var(--bg-card-hover));
  border: 1px solid var(--border-gold);
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 20px var(--glow-gold);
  position: relative;
  overflow: hidden;
}

.realm-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary), transparent);
  opacity: 0.5;
}

.realm-card::after {
  content: '';
  position: absolute;
  bottom: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, var(--glow-gold) 0%, transparent 60%);
  animation: ink-float 6s ease-in-out infinite;
  pointer-events: none;
}

.realm-label {
  display: block;
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
  letter-spacing: 2px;
  position: relative;
}

.realm-name {
  display: block;
  font-size: 24px;
  font-weight: 900;
  color: var(--primary);
  letter-spacing: 4px;
  text-shadow: 0 0 30px var(--glow-gold);
  position: relative;
}

/* 修为区域 */
.exp-section {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 12px;
  position: relative;
}

.exp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.exp-label {
  font-size: 12px;
  color: var(--text-ink);
  letter-spacing: 1px;
}

.exp-numbers {
  font-size: 11px;
  color: var(--text-dim);
}

.progress-bar {
  height: 12px;
  background: var(--bg-ink);
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--border-ink);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--jade-dark), var(--jade));
  border-radius: 6px;
  transition: width 0.3s ease;
  box-shadow: 0 0 10px var(--glow-jade), 0 0 20px var(--glow-jade);
  position: relative;
  animation: progress-glow 2s ease-in-out infinite;
}

@keyframes progress-glow {
  0%, 100% { box-shadow: 0 0 5px var(--glow-jade); }
  50% { box-shadow: 0 0 15px var(--glow-jade), 0 0 25px var(--glow-jade); }
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
  animation: ink-shimmer 3s infinite;
}

.speed-info {
  display: block;
  font-size: 10px;
  color: var(--jade);
  margin-top: 6px;
  text-align: right;
  letter-spacing: 1px;
}

/* 突破区域 */
.breakthrough-section {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 14px;
  text-align: center;
}

.breakthrough-btn {
  padding: 12px 40px;
  border-radius: 6px;
  display: inline-block;
  margin-bottom: 8px;
  transition: all 0.2s;
  cursor: pointer;
  border: none;
  position: relative;
  overflow: hidden;
}

.breakthrough-btn:active {
  transform: scale(0.96);
}

.breakthrough-btn.success {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  box-shadow: 0 4px 20px var(--glow-gold);
  animation: btn-pulse 2s ease-in-out infinite;
}

@keyframes btn-pulse {
  0%, 100% { box-shadow: 0 4px 15px var(--glow-gold); }
  50% { box-shadow: 0 4px 30px var(--glow-gold), 0 0 40px var(--glow-gold); transform: scale(1.02); }
}

.breakthrough-btn.success .btn-text {
  color: var(--bg-ink);
}

.breakthrough-btn.disabled {
  background: var(--bg-ink-light);
  opacity: 0.4;
  cursor: not-allowed;
}

.breakthrough-btn.disabled .btn-text {
  color: var(--text-dim);
}

.btn-text {
  font-size: 16px;
  font-weight: bold;
  display: block;
  letter-spacing: 3px;
}

.btn-cost {
  font-size: 10px;
  color: var(--danger);
  display: block;
  margin-top: 2px;
}

.breakthrough-rate {
  display: block;
  font-size: 12px;
  color: var(--primary);
  margin-bottom: 4px;
}

.pill-info {
  display: flex;
  justify-content: center;
  gap: 12px;
  font-size: 11px;
  margin-bottom: 4px;
}

.pill-name {
  color: var(--primary);
  font-weight: bold;
}

.pill-count {
  color: var(--text-dim);
}

.pill-hint {
  display: block;
  font-size: 10px;
  color: var(--jade);
}

/* 弹窗 */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(4px);
}

.modal-box {
  background: linear-gradient(135deg, var(--bg-card), var(--bg-card-hover));
  border: 1px solid var(--border-gold);
  border-radius: 12px;
  padding: 24px;
  width: 85%;
  max-width: 320px;
  text-align: center;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.6), 0 0 30px var(--glow-gold);
}

.modal-title {
  display: block;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 12px;
  letter-spacing: 2px;
}

.modal-title.success {
  color: var(--jade);
}

.modal-title.fail {
  color: var(--danger);
}

.modal-desc {
  display: block;
  font-size: 13px;
  color: var(--text-ink);
  margin-bottom: 16px;
  line-height: 1.6;
}

.modal-btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
  padding: 10px 28px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  display: inline-block;
  cursor: pointer;
  border: none;
  box-shadow: 0 4px 15px var(--glow-gold);
  transition: all 0.2s;
  letter-spacing: 2px;
}

.modal-btn:active {
  transform: scale(0.96);
}
</style>
