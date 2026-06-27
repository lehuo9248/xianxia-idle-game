<template>
  <div class="modal-mask" @click="closeEvent">
    <div class="modal-box" @click.stop>
      <!-- 事件标题 -->
      <div class="event-title">{{ state.currentEvent.title }}</div>

      <!-- 事件描述 -->
      <div class="event-desc">{{ state.currentEvent.desc }}</div>

      <!-- 选项 -->
      <div v-if="!eventResult" class="event-options">
        <div
          v-for="(option, index) in state.currentEvent.options"
          :key="index"
          class="option-btn"
          :class="{ disabled: !canAfford(option) }"
          @click="onChoose(index)"
        >
          <div class="option-text">{{ option.text }}</div>
          <div class="option-effects">
            <span
              v-for="(value, key) in option.effect"
              :key="key"
              class="effect-item"
              :class="{ negative: value < 0 }"
              v-if="typeof value === 'number'"
            >
              {{ effectLabel(key) }}{{ value > 0 ? '+' : '' }}{{ value }}
            </span>
          </div>
        </div>
      </div>

      <!-- 结果 -->
      <div v-else class="event-result">
        <div class="result-text">{{ eventResult }}</div>
        <div class="modal-btn" @click="closeEvent">
          <span>确定</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { state, formatNumber } from '../game/state.js'

const eventResult = ref(null)

function canAfford(option) {
  for (const [key, value] of Object.entries(option.effect)) {
    if (value < 0) {
      if (key === 'spiritStones' && state.spiritStones < Math.abs(value)) return false
      if (key === 'materials' && state.materials < Math.abs(value)) return false
      if (key === 'pills' && state.pills < Math.abs(value)) return false
    }
  }
  return true
}

function onChoose(index) {
  const option = state.currentEvent.options[index]
  if (!canAfford(option)) return

  for (const [key, value] of Object.entries(option.effect)) {
    if (key === 'spiritStones') state.spiritStones += value
    if (key === 'materials') state.materials += value
    if (key === 'pills') state.pills += value
    if (key === 'exp') {
      state.exp += value
      state.totalExp += value
    }
    if (key === 'alchemyExp') state.alchemyExp += value
    if (key === 'npc') {
      // 生成NPC
      import('../game/state.js').then(m => {
        m.addNpc(value)
      })
    }
  }

  eventResult.value = option.result
}

function closeEvent() {
  state.currentEvent = null
  eventResult.value = null
}

function effectLabel(key) {
  const labels = {
    spiritStones: '💎灵石',
    materials: '🧪材料',
    pills: '💊丹药',
    exp: '✨修为',
    alchemyExp: '⚗️炼丹经验',
  }
  return labels[key] || key
}
</script>

<style scoped>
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
  background: linear-gradient(135deg, #1a1a3e, #252550);
  border: 1px solid #ffd54f;
  border-radius: 12px;
  padding: 24px;
  width: 85%;
  max-width: 340px;
}

.event-title {
  display: block;
  font-size: 20px;
  font-weight: bold;
  color: #ffd54f;
  text-align: center;
  margin-bottom: 12px;
  letter-spacing: 2px;
}

.event-desc {
  display: block;
  font-size: 14px;
  color: #e0d5c0;
  line-height: 1.6;
  margin-bottom: 20px;
  text-align: center;
}

.event-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.option-btn {
  background: #1a1a2e;
  border: 1px solid #4fc3f7;
  border-radius: 8px;
  padding: 12px;
  transition: all 0.2s;
  cursor: pointer;
}

.option-btn.disabled {
  opacity: 0.4;
  border-color: #2a2a4a;
  cursor: not-allowed;
}

.option-btn:not(.disabled):active {
  background: #252540;
  border-color: #ffd54f;
}

.option-text {
  display: block;
  font-size: 15px;
  font-weight: bold;
  color: #e0d5c0;
  margin-bottom: 4px;
}

.option-effects {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.effect-item {
  font-size: 11px;
  color: #66bb6a;
}

.effect-item.negative {
  color: #ef5350;
}

.event-result {
  text-align: center;
}

.result-text {
  display: block;
  font-size: 14px;
  color: #e0d5c0;
  line-height: 1.6;
  margin-bottom: 20px;
}

.modal-btn {
  background: linear-gradient(135deg, #4fc3f7, #0288d1);
  color: #fff;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 15px;
  display: inline-block;
  cursor: pointer;
}
</style>
