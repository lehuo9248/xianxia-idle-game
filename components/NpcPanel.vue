<template>
  <div class="npc-panel">
    <div class="panel-title">修仙界</div>
    <div class="panel-subtitle">结交道友，双修问道</div>

    <!-- 双修状态 -->
    <div v-if="isDualActive" class="dual-status">
      <span class="dual-icon">💕</span>
      <span class="dual-text">双修中 · 修炼速度+{{ (state.dualCultivateBonus * 100).toFixed(0) }}%</span>
      <span class="dual-time">剩余 {{ dualTimeLeft }}秒</span>
    </div>

    <!-- Tab 切换 -->
    <div class="sub-tabs">
      <div class="sub-tab" :class="{ active: subTab === 'npcs' }" @click="subTab = 'npcs'">
        修士 ({{ state.npcs.length }})
      </div>
      <div class="sub-tab" :class="{ active: subTab === 'children' }" @click="subTab = 'children'">
        子嗣 ({{ state.children.length }})
      </div>
    </div>

    <!-- NPC 列表 -->
    <div v-if="subTab === 'npcs'">
      <div v-if="!state.npcs.length" class="empty-hint">
        暂无相识的修士，探索秘境或触发机缘事件来结交吧。
      </div>

      <!-- 道侣 -->
      <div v-if="daoCompanions.length" class="npc-group">
        <div class="group-title">💕 道侣 ({{ daoCompanions.length }})</div>
        <div
          v-for="npc in daoCompanions"
          :key="npc.id"
          class="npc-card"
          :class="{ selected: selectedNpc?.id === npc.id }"
          @click="selectedNpc = npc"
        >
          <div class="npc-header">
            <span class="npc-icon">💕</span>
            <span class="npc-name">{{ npc.name }}</span>
            <span class="npc-gender" :class="npc.gender">{{ npc.gender === 'male' ? '♂' : '♀' }}</span>
            <span class="npc-realm">{{ getRealmName(npc.realmIndex) }}</span>
          </div>
          <div class="npc-info">
            <span class="npc-affinity">好感 {{ npc.affinity }}</span>
          </div>
          <div v-if="npc.pregnant" class="npc-pregnant">🤰 有孕在身</div>
          <NpcDetail v-if="selectedNpc?.id === npc.id" :npc="npc" @click.stop />
        </div>
      </div>

      <!-- 好友 -->
      <div v-if="friends.length" class="npc-group">
        <div class="group-title">🤝 好友 ({{ friends.length }})</div>
        <div
          v-for="npc in friends"
          :key="npc.id"
          class="npc-card"
          :class="{ selected: selectedNpc?.id === npc.id }"
          @click="selectedNpc = npc"
        >
          <div class="npc-header">
            <span class="npc-icon">👤</span>
            <span class="npc-name">{{ npc.name }}</span>
            <span class="npc-gender" :class="npc.gender">{{ npc.gender === 'male' ? '♂' : '♀' }}</span>
            <span class="npc-realm">{{ getRealmName(npc.realmIndex) }}</span>
          </div>
          <div class="npc-info">
            <span class="npc-personality">{{ getPersonalityName(npc.personalityId) }}</span>
            <span class="npc-affinity">好感 {{ npc.affinity }}</span>
            <span class="npc-relation" :style="{ color: getRelationColor(npc.affinity) }">{{ getRelationName(npc.affinity) }}</span>
          </div>
          <NpcDetail v-if="selectedNpc?.id === npc.id" :npc="npc" @click.stop />
        </div>
      </div>

      <!-- 陌生人 -->
      <div v-if="strangers.length" class="npc-group">
        <div class="group-title">👥 陌生人 ({{ strangers.length }})</div>
        <div
          v-for="npc in strangers"
          :key="npc.id"
          class="npc-card"
          :class="{ selected: selectedNpc?.id === npc.id }"
          @click="selectedNpc = npc"
        >
          <div class="npc-header">
            <span class="npc-icon">👤</span>
            <span class="npc-name">{{ npc.name }}</span>
            <span class="npc-gender" :class="npc.gender">{{ npc.gender === 'male' ? '♂' : '♀' }}</span>
            <span class="npc-realm">{{ getRealmName(npc.realmIndex) }}</span>
          </div>
          <div class="npc-info">
            <span class="npc-personality">{{ getPersonalityName(npc.personalityId) }}</span>
            <span class="npc-affinity">好感 {{ npc.affinity }}</span>
          </div>
          <NpcDetail v-if="selectedNpc?.id === npc.id" :npc="npc" @click.stop />
        </div>
      </div>
    </div>

    <!-- 子嗣列表 -->
    <div v-if="subTab === 'children'">
      <div v-if="!state.children.length" class="empty-hint">
        暂无子嗣，与道侣双修可能诞下后代。
      </div>
      <div v-for="child in state.children" :key="child.id" class="child-card">
        <div class="child-header">
          <span class="child-icon">👶</span>
          <span class="child-name">{{ child.name }}</span>
          <span class="child-root">{{ getRootName(child.rootId) }}</span>
        </div>
        <div class="child-info">
          <span>天赋：{{ (child.talent * 100).toFixed(0) }}%</span>
          <span>{{ getGrowthStageName(child.growthStage) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state } from '../game/state.js'
import { getRelationLevel, getPersonality, NPC_SOURCES } from '../game/npc.js'
import { REALMS } from '../game/realms.js'
import NpcDetail from './NpcDetail.vue'

const subTab = ref('npcs')
const selectedNpc = ref(null)

const isDualActive = computed(() => state.dualCultivateEndTime > Date.now())
const dualTimeLeft = computed(() => {
  if (!isDualActive.value) return 0
  return Math.ceil((state.dualCultivateEndTime - Date.now()) / 1000)
})

const sortedNpcs = computed(() => {
  return [...state.npcs].sort((a, b) => b.affinity - a.affinity)
})

const daoCompanions = computed(() => sortedNpcs.value.filter(n => n.isDaoCompanion))
const friends = computed(() => sortedNpcs.value.filter(n => !n.isDaoCompanion && n.affinity >= 40))
const strangers = computed(() => sortedNpcs.value.filter(n => !n.isDaoCompanion && n.affinity < 40))

function getRealmName(index) {
  return REALMS[index]?.name || '未知'
}

function getRelationColor(affinity) {
  return getRelationLevel(affinity).color
}

function getRelationName(affinity) {
  return getRelationLevel(affinity).name
}

function getPersonalityName(id) {
  return getPersonality(id).name
}

function getGrowthStageName(stage) {
  return ['婴儿', '少年', '成年'][stage] || '未知'
}
</script>

<style scoped>
.npc-panel { display: flex; flex-direction: column; gap: 10px; }
.panel-title { font-size: 18px; font-weight: bold; color: var(--primary); letter-spacing: 2px; text-align: center; }
.panel-subtitle { font-size: 11px; color: var(--text-dim); text-align: center; }

.dual-status {
  background: linear-gradient(135deg, var(--bg-card), rgba(42, 20, 30, 0.8));
  border: 1px solid var(--danger);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.dual-icon { font-size: 18px; }
.dual-text { font-size: 13px; color: var(--danger); flex: 1; font-weight: bold; }
.dual-time { font-size: 11px; color: var(--text-dim); }

.npc-group {
  margin-bottom: 12px;
}

.group-title {
  font-size: 13px;
  color: var(--primary);
  letter-spacing: 1px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border-ink);
  margin-bottom: 8px;
}

.sub-tabs { display: flex; gap: 8px; }
.sub-tab {
  flex: 1;
  text-align: center;
  padding: 8px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  font-size: 13px;
  color: var(--text-dim);
  cursor: pointer;
}
.sub-tab.active { border-color: var(--primary); color: var(--primary); }

.empty-hint { text-align: center; color: var(--text-dim); font-size: 13px; padding: 20px; }

.npc-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 10px;
  margin-bottom: 6px;
  cursor: pointer;
  transition: all 0.2s;
}
.npc-card.selected { border-color: var(--primary); }

.npc-header { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
.npc-icon { font-size: 16px; }
.npc-name { font-size: 14px; font-weight: bold; color: var(--text-ink); flex: 1; }
.npc-gender { font-size: 12px; flex-shrink: 0; }
.npc-gender.male { color: #4fc3f7; }
.npc-gender.female { color: #ef5350; }
.npc-realm { font-size: 12px; }

.npc-info { display: flex; gap: 8px; font-size: 11px; color: var(--text-dim); }
.npc-affinity { color: var(--gold); }
.npc-pregnant { font-size: 11px; color: var(--danger); margin-top: 4px; }

/* 子嗣 */
.child-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 10px;
  margin-bottom: 6px;
}
.child-header { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.child-icon { font-size: 16px; }
.child-name { font-size: 14px; font-weight: bold; color: var(--text-ink); flex: 1; }
.child-root { font-size: 12px; color: var(--primary); }
.child-info { display: flex; gap: 12px; font-size: 11px; color: var(--text-dim); }
</style>
