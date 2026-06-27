<template>
  <div class="body-panel">
    <div class="panel-title">肉身修炼</div>
    <div class="panel-subtitle">灵液淬体，提升防御和生命</div>

    <div class="resource-bar">
      <span>🧪 灵液：{{ formatNumber(state.spiritLiquid) }}</span>
    </div>

    <!-- 当前肉身境界 -->
    <div class="current-realm">
      <div class="realm-label">肉身境界</div>
      <div class="realm-name">{{ currentRealm?.name || '未修炼' }}</div>
      <div v-if="currentRealm" class="realm-icon">{{ currentRealm.icon }}</div>
    </div>

    <!-- 属性加成 -->
    <div class="bonus-card">
      <div class="bonus-row"><span>🛡️ 防御加成</span><span>+{{ bodyBonus.defense }}</span></div>
      <div class="bonus-row"><span>❤️ 生命加成</span><span>+{{ bodyBonus.hp }}</span></div>
    </div>

    <!-- 升级按钮 -->
    <div
      v-if="nextRealm"
      class="upgrade-btn"
      :class="{ disabled: !canUpgrade }"
      @click="onUpgrade"
    >
      <span>淬体突破 → {{ nextRealm.name }}</span>
      <span class="cost">灵液 {{ nextRealm.cost }}</span>
    </div>
    <div v-else class="maxed-text">已达最高境界</div>

    <!-- 境界列表 -->
    <div class="section-title">肉身境界</div>
    <div
      v-for="(realm, i) in realms"
      :key="realm.id"
      class="realm-card"
      :class="{ achieved: i < (state.bodyLevel || 0) }"
    >
      <span class="realm-icon">{{ realm.icon }}</span>
      <span class="realm-name">{{ realm.name }}</span>
      <span class="realm-bonus">防+{{ realm.defense }} 血+{{ realm.hp }}</span>
      <span class="realm-cost">灵液 {{ realm.cost }}</span>
      <span class="realm-status">{{ i < (state.bodyLevel || 0) ? '✅' : '🔒' }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, upgradeBody, formatNumber } from '../game/state.js'
import { BODY_REALMS, getBodyBonuses } from '../game/bodyCultivation.js'

const realms = BODY_REALMS
const currentRealm = computed(() => BODY_REALMS[(state.bodyLevel || 0) - 1])
const nextRealm = computed(() => BODY_REALMS[state.bodyLevel || 0])
const bodyBonus = computed(() => getBodyBonuses(state.bodyLevel || 0))
const canUpgrade = computed(() => {
  if (!nextRealm.value) return false
  return (state.spiritLiquid || 0) >= nextRealm.value.cost
})

function onUpgrade() { upgradeBody() }
</script>

<style scoped>
.body-panel { display: flex; flex-direction: column; gap: 10px; }
.panel-title { font-size: 18px; font-weight: bold; color: var(--primary); }
.panel-subtitle { font-size: 12px; color: var(--text-dim); }
.resource-bar { font-size: 13px; color: var(--text-ink); background: var(--bg-card); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-ink); }
.current-realm { background: linear-gradient(135deg, rgba(42, 26, 26, 0.8), rgba(58, 37, 37, 0.8)); border: 1px solid #8d6e63; border-radius: 12px; padding: 16px; text-align: center; }
.realm-label { font-size: 12px; color: var(--text-dim); }
.realm-name { font-size: 22px; font-weight: bold; color: #8d6e63; }
.realm-icon { font-size: 32px; margin-top: 4px; }
.bonus-card { background: var(--bg-card); border: 1px solid var(--border-ink); border-radius: 8px; padding: 10px; }
.bonus-row { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-ink); padding: 2px 0; }
.upgrade-btn { background: linear-gradient(135deg, #8d6e63, #5d4037); color: #fff; padding: 12px 20px; border-radius: 8px; font-size: 14px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
.upgrade-btn.disabled { background: var(--bg-ink-light); color: var(--text-dim); cursor: not-allowed; }
.upgrade-btn .cost { font-size: 12px; opacity: 0.8; }
.maxed-text { text-align: center; color: var(--jade); font-size: 14px; padding: 12px; }
.section-title { font-size: 14px; color: var(--primary); margin-top: 4px; }
.realm-card { background: var(--bg-card); border: 1px solid var(--border-ink); border-radius: 8px; padding: 10px; display: flex; align-items: center; gap: 8px; font-size: 13px; }
.realm-card.achieved { border-color: var(--jade); }
.realm-card .realm-icon { font-size: 16px; }
.realm-card .realm-name { font-weight: bold; color: var(--text-ink); flex: 1; }
.realm-card .realm-bonus { color: var(--jade); font-size: 11px; }
.realm-card .realm-cost { color: #ffd54f; font-size: 11px; }
.realm-card .realm-status { font-size: 14px; }
</style>
