<template>
  <div class="spell-panel">
    <div class="panel-title">法术</div>
    <div class="panel-subtitle">六系法术，战斗时概率触发额外伤害</div>

    <!-- 已学法术 -->
    <div v-if="state.learnedSpells.length" class="section-title">已学法术 ({{ state.learnedSpells.length }})</div>
    <div v-if="!state.learnedSpells.length" class="empty-hint">
      暂无法术，加入门派可学习
    </div>
    <div v-for="id in state.learnedSpells" :key="id" class="spell-card">
      <div class="spell-row">
        <span class="spell-icon">{{ getSpell(id)?.icon }}</span>
        <span class="spell-name" :style="{ color: getElementColor(getSpell(id)?.element) }">{{ getSpell(id)?.name }}</span>
        <span class="spell-element">{{ getElementName(getSpell(id)?.element) }}</span>
        <span class="spell-damage">伤害{{ getSpell(id)?.damage }}</span>
        <span class="spell-chance">{{ (getSpell(id)?.chance * 100).toFixed(0) }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { state } from '../game/state.js'
import { getSpellById, ELEMENTS } from '../game/spells.js'

function getSpell(id) { return getSpellById(id) }
function getElementColor(el) { return ELEMENTS.find(e => e.id === el)?.color || '#e0d5c0' }
function getElementName(el) { return ELEMENTS.find(e => e.id === el)?.name || '' }
</script>

<style scoped>
.spell-panel { display: flex; flex-direction: column; gap: 10px; }
.panel-title { font-size: 18px; font-weight: bold; color: var(--primary); letter-spacing: 2px; text-align: center; }
.panel-subtitle { font-size: 12px; color: var(--text-dim); text-align: center; }
.section-title { font-size: 13px; color: var(--primary); letter-spacing: 1px; }
.empty-hint { text-align: center; color: var(--text-dim); font-size: 13px; padding: 20px; }

.spell-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
}

.spell-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.spell-icon { font-size: 16px; flex-shrink: 0; }
.spell-name { font-size: 13px; font-weight: bold; flex: 1; }
.spell-element { font-size: 10px; color: var(--text-dim); }
.spell-damage { font-size: 11px; color: var(--jade); }
.spell-chance { font-size: 11px; color: var(--primary); }
</style>
