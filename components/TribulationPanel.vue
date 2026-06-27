<template>
  <div class="tribulation-modal" v-if="state.tribulation">
    <div class="tribulation-box">
      <!-- 未开始 -->
      <div v-if="!state.tribulation.isActive" class="tribulation-intro">
        <div class="trib-icon">{{ state.tribulation.tribulationIcon }}</div>
        <div class="trib-title">天劫降临：{{ state.tribulation.tribulationName }}</div>
        <div class="trib-desc">{{ state.tribulation.tribulationDesc }}</div>
        <div class="trib-info">
          <div>共 {{ state.tribulation.totalRounds }} 轮</div>
          <div>生命值：{{ state.tribulation.hp }}</div>
          <div>每轮时间：{{ (state.tribulation.timePerRound / 1000).toFixed(1) }}秒</div>
        </div>
        <div class="trib-hint">每轮你需要尽快点击"抵御"按钮，越快伤害越低</div>
        <div class="start-btn" @click="onStart">开始渡劫</div>
      </div>

      <!-- 渡劫中 -->
      <div v-else class="tribulation-active">
        <div class="trib-header">
          <span class="trib-round">第 {{ state.tribulation.currentRound + 1 }} / {{ state.tribulation.totalRounds }} 轮</span>
          <span class="trib-name">{{ state.tribulation.tribulationIcon }} {{ state.tribulation.tribulationName }}</span>
        </div>

        <!-- 生命条 -->
        <div class="hp-bar-container">
          <div class="hp-bar">
            <div class="hp-fill" :style="{ width: hpPercent + '%' }"></div>
          </div>
          <div class="hp-text">{{ state.tribulation.hp }} / {{ state.tribulation.maxHp }}</div>
        </div>

        <!-- 计时条 -->
        <div class="timer-bar">
          <div class="timer-fill" :style="{ width: timerPercent + '%' }"></div>
        </div>

        <!-- 抵御按钮 -->
        <div class="resist-btn" @click="onResist">抵御！</div>

        <!-- 结果提示 -->
        <div v-if="roundResult" class="round-result" :class="roundResult.type">
          {{ roundResult.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { state, startTribulation, tribulationRound } from '../game/state.js'

const roundResult = ref(null)
let resultTimer = null
let timerInterval = null

const hpPercent = computed(() => {
  if (!state.tribulation) return 0
  return (state.tribulation.hp / state.tribulation.maxHp * 100).toFixed(1)
})

const timerPercent = ref(100)

onMounted(() => {
  // 更新计时条
  timerInterval = setInterval(() => {
    if (!state.tribulation || !state.tribulation.isActive) return
    const elapsed = Date.now() - state.tribulation.roundStartTime
    const ratio = Math.max(0, 1 - elapsed / state.tribulation.timePerRound)
    timerPercent.value = (ratio * 100).toFixed(1)
  }, 50)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
  if (resultTimer) clearTimeout(resultTimer)
})

function onStart() {
  startTribulation()
}

function onResist() {
  if (!state.tribulation || !state.tribulation.isActive) return

  const result = tribulationRound()
  if (!result) return

  if (result.complete) {
    if (result.win) {
      roundResult.value = { type: 'win', text: `渡劫成功！修为+${result.reward.exp}，灵石+${result.reward.stones}` }
    } else {
      roundResult.value = { type: 'lose', text: '渡劫失败，修为倒退...' }
    }
    resultTimer = setTimeout(() => {
      roundResult.value = null
    }, 3000)
  } else {
    const r = result.result
    if (r.isPerfect) {
      roundResult.value = { type: 'perfect', text: '完美闪避！' }
    } else if (r.isHit) {
      roundResult.value = { type: 'hit', text: `受到 ${r.damage} 点伤害` }
    }
    resultTimer = setTimeout(() => {
      roundResult.value = null
    }, 800)
  }
}
</script>

<style scoped>
.tribulation-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.tribulation-box {
  background: linear-gradient(135deg, #1a0a0a, #2a1515);
  border: 2px solid #ef5350;
  border-radius: 16px;
  padding: 24px;
  width: 90%;
  max-width: 360px;
  text-align: center;
  box-shadow: 0 0 40px rgba(239, 83, 80, 0.3);
}

.tribulation-intro .trib-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.tribulation-intro .trib-title {
  font-size: 20px;
  font-weight: bold;
  color: #ef5350;
  margin-bottom: 8px;
}

.tribulation-intro .trib-desc {
  font-size: 14px;
  color: #e0d5c0;
  margin-bottom: 12px;
}

.tribulation-intro .trib-info {
  font-size: 13px;
  color: #8a8a9a;
  margin-bottom: 8px;
}

.tribulation-intro .trib-hint {
  font-size: 12px;
  color: #ffd54f;
  margin-bottom: 16px;
}

.start-btn {
  background: linear-gradient(135deg, #ef5350, #c62828);
  color: #fff;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  display: inline-block;
  cursor: pointer;
}

.tribulation-active .trib-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.trib-round {
  font-size: 13px;
  color: #8a8a9a;
}

.trib-name {
  font-size: 14px;
  color: #ef5350;
}

.hp-bar-container {
  margin-bottom: 8px;
}

.hp-bar {
  height: 12px;
  background: #0a0a12;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid #3a3a3a;
}

.hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #ef5350, #66bb6a);
  border-radius: 6px;
  transition: width 0.3s;
}

.hp-text {
  font-size: 11px;
  color: #8a8a9a;
  margin-top: 2px;
}

.timer-bar {
  height: 6px;
  background: #0a0a12;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 16px;
}

.timer-fill {
  height: 100%;
  background: #ffd54f;
  border-radius: 3px;
  transition: width 0.05s linear;
}

.resist-btn {
  background: linear-gradient(135deg, #ffd54f, #ff8f00);
  color: #1a1a2e;
  padding: 16px 48px;
  border-radius: 12px;
  font-size: 20px;
  font-weight: bold;
  display: inline-block;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(255, 213, 79, 0.3);
  margin-bottom: 12px;
}

.round-result {
  font-size: 14px;
  font-weight: bold;
  padding: 6px 12px;
  border-radius: 6px;
  display: inline-block;
}

.round-result.perfect {
  color: #66bb6a;
  background: rgba(102, 187, 106, 0.15);
}

.round-result.hit {
  color: #ef5350;
  background: rgba(239, 83, 80, 0.15);
}

.round-result.win {
  color: #ffd54f;
  background: rgba(255, 213, 79, 0.15);
}

.round-result.lose {
  color: #ef5350;
  background: rgba(239, 83, 80, 0.15);
}
</style>
