<template>
  <div class="adventure-panel">
    <div class="panel-title">历练</div>
    <div class="panel-subtitle">探索世界，获取资源</div>

    <!-- 进行中的历练 -->
    <div v-if="activeAdventure" class="active-card">
      <div class="active-header">
        <span class="active-icon">{{ activeAdventure.icon }}</span>
        <span class="active-name">{{ activeAdventure.name }}</span>
      </div>
      <div class="active-desc">{{ activeAdventure.desc }}</div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>
      <div class="active-time">剩余 {{ timeLeft }}秒</div>
      <div v-if="progressPercent >= 100" class="claim-btn" @click="onClaim">领取奖励</div>
    </div>

    <!-- 可选历练 -->
    <div class="section-title">可选历练</div>
    <div
      v-for="adventure in availableAdventures"
      :key="adventure.id"
      class="adventure-card"
      :class="{ disabled: activeAdventure }"
      @click="onStart(adventure)"
    >
      <div class="adventure-header">
        <span class="adventure-icon">{{ adventure.icon }}</span>
        <span class="adventure-name">{{ adventure.name }}</span>
        <span class="adventure-time">{{ formatDuration(adventure.duration) }}</span>
      </div>
      <div class="adventure-desc">{{ adventure.desc }}</div>
      <div class="adventure-rewards">
        <span v-if="adventure.rewards.herbs" class="reward-tag">🌿 {{ adventure.rewards.herbs.min }}-{{ adventure.rewards.herbs.max }}</span>
        <span v-if="adventure.rewards.stones" class="reward-tag">💎 {{ adventure.rewards.stones.min }}-{{ adventure.rewards.stones.max }}</span>
        <span v-if="adventure.rewards.materials" class="reward-tag">🧪 {{ adventure.rewards.materials.min }}-{{ adventure.rewards.materials.max }}</span>
      </div>
      <div class="adventure-risk">
        风险：{{ (adventure.risk * 100).toFixed(0) }}% 概率遇险
      </div>
    </div>

    <!-- 结果弹窗 -->
    <div v-if="result" class="modal-mask" @click="result = null">
      <div class="modal-box" @click.stop>
        <div class="modal-icon">{{ result.riskTriggered ? '⚠️' : '✨' }}</div>
        <div class="modal-title">{{ result.riskTriggered ? '遇险！' : '历练完成！' }}</div>
        <div class="modal-rewards">
          <div v-if="result.rewards.herbs" class="reward-item">🌿 药草 +{{ result.rewards.herbs }}</div>
          <div v-if="result.rewards.stones" class="reward-item">💎 灵石 +{{ formatNumber(result.rewards.stones) }}</div>
          <div v-if="result.rewards.materials" class="reward-item">🧪 材料 +{{ result.rewards.materials }}</div>
        </div>
        <div v-if="result.rareDrop" class="rare-drop">
          ✨ 稀有掉落：{{ result.rareDrop }}
        </div>
        <div v-if="result.riskTriggered" class="risk-penalty">
          损失修为：{{ formatNumber(Math.abs(result.riskPenalty?.exp || 0)) }}
        </div>
        <div class="modal-btn" @click="result = null">确定</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, formatNumber } from '../game/state.js'
import { getAvailableAdventures, createAdventureState, calcAdventureResult } from '../game/adventure.js'

const activeAdventureState = ref(null)
const result = ref(null)

const availableAdventures = computed(() => getAvailableAdventures(state.realmIndex))

const activeAdventure = computed(() => {
  if (!activeAdventureState.value) return null
  const adv = getAvailableAdventures(state.realmIndex).find(a => a.id === activeAdventureState.value.adventureId)
  return adv
})

const progressPercent = computed(() => {
  if (!activeAdventureState.value) return 0
  const elapsed = Date.now() - activeAdventureState.value.startTime
  return Math.min(100, (elapsed / activeAdventureState.value.duration) * 100)
})

const timeLeft = computed(() => {
  if (!activeAdventureState.value) return 0
  const elapsed = Date.now() - activeAdventureState.value.startTime
  return Math.max(0, Math.ceil((activeAdventureState.value.duration - elapsed) / 1000))
})

function formatDuration(seconds) {
  if (seconds >= 3600) return Math.floor(seconds / 3600) + '小时'
  if (seconds >= 60) return Math.floor(seconds / 60) + '分钟'
  return seconds + '秒'
}

function onStart(adventure) {
  if (activeAdventureState.value) return
  activeAdventureState.value = createAdventureState(adventure.id)
}

function onClaim() {
  if (!activeAdventureState.value || !activeAdventure.value) return

  const adventure = activeAdventure.value
  const luckBonus = (state.stats?.luck || 0) * 0.01
  const resultData = calcAdventureResult(adventure, state.realmIndex, luckBonus)

  // 应用奖励
  if (resultData.rewards.herbs) state.herbs += resultData.rewards.herbs
  if (resultData.rewards.stones) state.spiritStones += resultData.rewards.stones
  if (resultData.rewards.materials) state.materials += resultData.rewards.materials

  // 计数
  state.adventureCount = (state.adventureCount || 0) + 1

  // 应用风险惩罚
  if (resultData.riskTriggered && resultData.riskPenalty) {
    state.exp = Math.max(0, state.exp + resultData.riskPenalty.exp)
  }

  result.value = {
    ...resultData,
    riskPenalty: resultData.riskTriggered ? resultData.riskPenalty : null,
  }

  activeAdventureState.value = null
}
</script>

<style scoped>
.adventure-panel {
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

.active-card {
  background: linear-gradient(135deg, var(--bg-card), rgba(26, 42, 30, 0.8));
  border: 1px solid var(--jade-dark);
  border-radius: 12px;
  padding: 16px;
}

.active-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.active-icon { font-size: 20px; }
.active-name { font-size: 16px; font-weight: bold; color: var(--jade); }
.active-desc { font-size: 12px; color: var(--text-dim); margin-bottom: 8px; }

.progress-bar {
  height: 10px;
  background: var(--bg-ink);
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid var(--border-ink);
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--jade-dark), var(--jade));
  border-radius: 5px;
  transition: width 1s linear;
}

.active-time {
  font-size: 11px;
  color: var(--text-dim);
  text-align: center;
  margin-bottom: 8px;
}

.claim-btn {
  background: linear-gradient(135deg, var(--jade), var(--jade-dark));
  color: #fff;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  cursor: pointer;
}

.section-title {
  font-size: 13px;
  color: var(--primary);
  letter-spacing: 1px;
}

.adventure-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.adventure-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.adventure-card:not(.disabled):active {
  border-color: var(--primary);
}

.adventure-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.adventure-icon { font-size: 18px; }
.adventure-name { font-size: 14px; font-weight: bold; color: var(--text-ink); flex: 1; }
.adventure-time { font-size: 11px; color: var(--text-dim); }

.adventure-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.adventure-rewards {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 4px;
}

.reward-tag {
  font-size: 10px;
  color: var(--jade);
  background: rgba(126, 196, 168, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}

.adventure-risk {
  font-size: 10px;
  color: var(--danger);
}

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
}

.modal-box {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: 12px;
  padding: 24px;
  width: 85%;
  max-width: 320px;
  text-align: center;
}

.modal-icon { font-size: 36px; margin-bottom: 8px; }
.modal-title { font-size: 18px; font-weight: bold; color: var(--primary); margin-bottom: 12px; }

.modal-rewards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.reward-item {
  font-size: 14px;
  color: var(--jade);
}

.rare-drop {
  font-size: 14px;
  color: var(--gold);
  margin-bottom: 8px;
  font-weight: bold;
}

.risk-penalty {
  font-size: 12px;
  color: var(--danger);
  margin-bottom: 12px;
}

.modal-btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
  padding: 10px 28px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  border: none;
}
</style>
