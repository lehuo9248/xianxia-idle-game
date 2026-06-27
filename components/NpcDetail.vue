<template>
  <div class="npc-detail" @click.stop>
    <!-- 状态信息 -->
    <div class="detail-status">
      <div class="status-row">
        <span class="status-label">性别</span>
        <span class="status-value">{{ npc.gender === 'male' ? '♂ 男修' : '♀ 女修' }}</span>
      </div>
      <div class="status-row">
        <span class="status-label">灵根</span>
        <span class="status-value">{{ getRootName(npc.rootId) }}</span>
      </div>
      <div class="status-row">
        <span class="status-label">性格</span>
        <span class="status-value">{{ getPersonalityName(npc.personalityId) }}</span>
      </div>
      <div class="status-row">
        <span class="status-label">来源</span>
        <span class="status-value">{{ getSourceName(npc.source) }}</span>
      </div>
      <div class="status-row" v-if="npc.isDaoCompanion">
        <span class="status-label">关系</span>
        <span class="status-value highlight">💕 道侣</span>
      </div>
      <div class="status-row" v-if="npc.gender === state.playerGender">
        <span class="status-label">提示</span>
        <span class="status-value dim">同性无法结缘或双修</span>
      </div>
    </div>

    <!-- 交谈对话 -->
    <div class="chat-section">
      <div class="chat-title">💬 交谈</div>
      <div class="chat-dialogue">{{ chatDialogue }}</div>
      <div class="chat-btn" @click="onChat">再次交谈</div>
    </div>

    <!-- 互动按钮 -->
    <div class="interact-grid">
      <div class="interact-btn" @click="onGift">
        <span class="btn-icon">🎁</span>
        <span class="btn-label">送礼</span>
      </div>
      <div class="interact-btn" @click="onDuel">
        <span class="btn-icon">⚔️</span>
        <span class="btn-label">切磋</span>
      </div>
      <div class="interact-btn" :class="{ locked: !canDualWith }" @click="onDualCultivate">
        <span class="btn-icon">💕</span>
        <span class="btn-label">双修</span>
      </div>
      <div class="interact-btn bond" :class="{ locked: !canBondWith }" @click="onBond">
        <span class="btn-icon">💍</span>
        <span class="btn-label">结缘</span>
      </div>
    </div>

    <!-- 互动结果 -->
    <div v-if="interactResult" class="interact-result" :class="interactResult.type">
      {{ interactResult.message }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, giftNpc, chatNpc, duelNpc, dualCultivateNpc, bondNpc } from '../game/state.js'
import { getPersonality, getChatDialogue, canBond, canDual, NPC_SOURCES } from '../game/npc.js'

const props = defineProps({ npc: Object })

const interactResult = ref(null)
const chatDialogue = ref(getChatDialogue(props.npc.affinity))

const canDualWith = computed(() => canDual(props.npc, state.playerGender).ok)
const canBondWith = computed(() => canBond(props.npc, state.playerGender).ok)

function getRootName(rootId) {
  const names = { metal: '金灵根', wood: '木灵根', water: '水灵根', fire: '火灵根', earth: '土灵根' }
  return names[rootId] || '未知'
}

function getPersonalityName(id) { return getPersonality(id).name }
function getSourceName(source) { return NPC_SOURCES[source]?.name || '未知' }

function showResult(type, message) {
  interactResult.value = { type, message }
  setTimeout(() => { interactResult.value = null }, 3000)
}

function onChat() {
  const result = chatNpc(props.npc.id)
  chatDialogue.value = getChatDialogue(props.npc.affinity, props.npc.isDaoCompanion)
  showResult(result.success ? 'success' : 'fail', result.message || result.reason)
}

function onGift() {
  if (state.spiritStones < 200) { showResult('fail', '灵石不足'); return }
  const result = giftNpc(props.npc.id, 200)
  showResult(result.success ? 'success' : 'fail', result.success ? `好感度+${result.gain}` : result.reason)
  chatDialogue.value = getChatDialogue(props.npc.affinity, props.npc.isDaoCompanion)
}

function onDuel() {
  const result = duelNpc(props.npc.id)
  showResult(result.success ? 'success' : 'fail', result.message || result.reason)
}

function onDualCultivate() {
  const check = canDual(props.npc, state.playerGender)
  if (!check.ok) { showResult('fail', check.reason); return }
  const result = dualCultivateNpc(props.npc.id)
  showResult(result.success ? 'success' : 'fail', result.message || result.reason)
}

function onBond() {
  const check = canBond(props.npc, state.playerGender)
  if (!check.ok) { showResult('fail', check.reason); return }
  const result = bondNpc(props.npc.id)
  showResult(result.success ? 'success' : 'fail', result.message || result.reason)
  // 结缘后对话变为道侣专属
  chatDialogue.value = getChatDialogue(props.npc.affinity, true)
}
</script>

<style scoped>
.npc-detail {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border-ink);
}

.detail-status {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
}

.status-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.status-label {
  color: var(--text-dim);
  min-width: 35px;
  flex-shrink: 0;
}

.status-value { color: var(--text-ink); }
.status-value.highlight { color: var(--danger); }
.status-value.dim { color: var(--text-dim); font-size: 11px; }

.chat-section {
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
  margin-bottom: 10px;
}

.chat-title { font-size: 12px; color: var(--primary); margin-bottom: 6px; }

.chat-dialogue {
  font-size: 13px;
  color: var(--text-ink);
  line-height: 1.6;
  padding: 8px;
  background: var(--bg-card);
  border-radius: 6px;
  margin-bottom: 8px;
  min-height: 40px;
}

.chat-btn {
  text-align: center;
  padding: 6px;
  border-radius: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  font-size: 12px;
  color: var(--primary);
  cursor: pointer;
}

.chat-btn:active { border-color: var(--primary); }

.interact-grid {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.interact-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  transition: all 0.2s;
}

.interact-btn:active { border-color: var(--primary); }
.interact-btn.locked { opacity: 0.35; cursor: not-allowed; }
.interact-btn.bond { border-color: var(--danger); }
.btn-icon { font-size: 14px; }
.btn-label { font-size: 11px; color: var(--text-ink); }

.interact-result {
  font-size: 12px;
  padding: 8px;
  border-radius: 6px;
  text-align: center;
}

.interact-result.success { color: var(--jade); background: rgba(126, 196, 168, 0.1); }
.interact-result.fail { color: var(--danger); background: rgba(196, 74, 74, 0.1); }
</style>
