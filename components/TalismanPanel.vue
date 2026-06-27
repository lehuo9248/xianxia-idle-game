<template>
  <div class="talisman-panel">
    <div class="panel-title">符篆</div>
    <div class="panel-subtitle">制符获取临时增益</div>

    <!-- 激活中的符篆 -->
    <div v-if="activeTalismans.length" class="section-title">激活中</div>
    <div v-for="t in activeTalismans" :key="t.id" class="active-card">
      <span class="active-icon">{{ t.icon }}</span>
      <span class="active-name">{{ t.name }}</span>
      <span class="active-time">剩余 {{ t.remaining }}秒</span>
    </div>

    <!-- 可制符篆 -->
    <div class="section-title">可制符篆</div>
    <div
      v-for="talisman in availableTalismans"
      :key="talisman.id"
      class="talisman-card"
      @click="onCraft(talisman)"
    >
      <div class="talisman-header">
        <span class="talisman-icon">{{ talisman.icon }}</span>
        <span class="talisman-name">{{ talisman.name }}</span>
        <span class="talisman-rate">成功率 {{ (talisman.successRate * 100).toFixed(0) }}%</span>
      </div>
      <div class="talisman-desc">{{ talisman.desc }}</div>
      <div class="talisman-effect">
        效果：{{ getEffectText(talisman) }} · 持续 {{ formatDuration(talisman.duration) }}
      </div>
      <div class="talisman-cost">
        💎 {{ formatNumber(talisman.craftCost.stones) }} · 🧪 {{ talisman.craftCost.materials }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, doCraftTalisman, formatNumber } from '../game/state.js'
import { TALISMANS, getAvailableTalismans } from '../game/talismans.js'

const availableTalismans = computed(() => getAvailableTalismans(state.realmIndex))

const activeTalismans = computed(() => {
  const now = Date.now()
  return state.activeTalismans
    .filter(t => now < t.endTime)
    .map(t => {
      const talisman = TALISMANS.find(ta => ta.id === t.id)
      return {
        id: t.id,
        icon: talisman?.icon || '?',
        name: talisman?.name || '未知',
        remaining: Math.ceil((t.endTime - now) / 1000),
      }
    })
})

function getEffectText(talisman) {
  const e = talisman.effect
  if (e.type === 'speed') return `修炼速度 +${(e.value * 100).toFixed(0)}%`
  if (e.type === 'attack') return `攻击 +${e.value}`
  if (e.type === 'defense') return `防御 +${e.value}`
  if (e.type === 'hp') return `生命 +${e.value}`
  if (e.type === 'critRate') return `暴击 +${(e.value * 100).toFixed(0)}%`
  if (e.type === 'dodgeRate') return `闪避 +${(e.value * 100).toFixed(0)}%`
  return ''
}

function formatDuration(seconds) {
  if (seconds >= 60) return `${Math.floor(seconds / 60)}分钟`
  return `${seconds}秒`
}

function onCraft(talisman) {
  doCraftTalisman(talisman.id)
}
</script>

<style scoped>
.talisman-panel { display: flex; flex-direction: column; gap: 10px; }
.panel-title { font-size: 18px; font-weight: bold; color: var(--primary); }
.panel-subtitle { font-size: 12px; color: var(--text-dim); }
.section-title { font-size: 14px; color: var(--primary); margin-top: 4px; }
.active-card { background: rgba(26, 42, 30, 0.8); border: 1px solid var(--jade); border-radius: 8px; padding: 8px 12px; display: flex; align-items: center; gap: 8px; }
.active-icon { font-size: 16px; }
.active-name { font-size: 13px; font-weight: bold; color: var(--jade); flex: 1; }
.active-time { font-size: 11px; color: var(--text-dim); }
.talisman-card { background: var(--bg-card); border: 1px solid var(--border-ink); border-radius: 10px; padding: 12px; cursor: pointer; }
.talisman-card:active { border-color: var(--primary); }
.talisman-header { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.talisman-icon { font-size: 16px; }
.talisman-name { font-size: 14px; font-weight: bold; color: var(--text-ink); flex: 1; }
.talisman-rate { font-size: 11px; color: var(--danger); }
.talisman-desc { font-size: 12px; color: var(--text-dim); margin-bottom: 4px; }
.talisman-effect { font-size: 12px; color: var(--jade); margin-bottom: 4px; }
.talisman-cost { font-size: 12px; color: var(--primary); }
</style>
