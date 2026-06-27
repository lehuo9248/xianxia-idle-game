<template>
  <div class="debug-panel" v-if="visible">
    <div class="debug-title">🛠️ 测试面板</div>
    <div class="debug-btns">
      <div class="debug-section">资源</div>
      <button @click="addStones">灵石 +100万</button>
      <button @click="addExp">修为拉满</button>
      <button @click="addPills">丹药 +100</button>
      <button @click="addMaterials">材料 +500</button>
      <button @click="addHerbs">药草 +1000</button>
      <button @click="addBreakthroughPills">突破丹 +50</button>
      <button @click="addLiquid">灵液 +1000</button>
      <button @click="addContribution">贡献 +5000</button>

      <div class="debug-section">境界跳跃</div>
      <button @click="skipToZhuji">→ 筑基期</button>
      <button @click="skipToJiedan">→ 结丹期</button>
      <button @click="skipToYuanying">→ 元婴期</button>
      <button @click="skipToHuashen">→ 化神期</button>

      <div class="debug-section">功能解锁</div>
      <button @click="unlockAll">解锁全部功能</button>
      <button @click="learnBestTechnique">学习最强功法</button>
      <button @click="unlockAllAchievements">解锁全部成就</button>
      <button @click="learnAllSpells">学会全部法术</button>
      <button @click="maxAllCave">洞府全满</button>
      <button @click="maxBody">肉身全满</button>

      <div class="debug-section">NPC</div>
      <button @click="addRandomNpc">生成随机NPC</button>
      <button @click="addAllNpcTypes">生成全部类型NPC</button>

      <div class="debug-section">其他</div>
      <button @click="clearSave" class="danger">清除存档</button>
    </div>
  </div>
  <button class="debug-toggle" @click="visible = !visible">
    {{ visible ? '关闭' : '🛠️' }}
  </button>
</template>

<script setup>
import { ref } from 'vue'
import { state, updateExpRequired, recalcStats, addNpc } from '../game/state.js'
import { REALMS, getBreakthroughPillId } from '../game/realms.js'
import { TECHNIQUES } from '../game/techniques.js'
import { SPELLS } from '../game/spells.js'
import { ACHIEVEMENTS } from '../game/achievements.js'
import { BODY_REALMS } from '../game/bodyCultivation.js'
import { clearSave as _clearSave } from '../game/storage.js'

const visible = ref(false)

function addStones() { state.spiritStones += 1000000 }
function addExp() { state.exp = state.expRequired }
function addPills() { state.pills += 100 }
function addMaterials() { state.materials += 500 }
function addHerbs() { state.herbs += 1000 }
function addLiquid() { state.spiritLiquid += 1000 }
function addContribution() { state.contribution += 5000 }

function addBreakthroughPills() {
  // 给当前境界的突破丹+50
  const pillId = getBreakthroughPillId(state.realmIndex)
  if (pillId) {
    state.breakthroughPills[pillId] = (state.breakthroughPills[pillId] || 0) + 50
  }
}

function skipTo(realmIndex, subLevelIndex = 0) {
  state.realmIndex = realmIndex
  state.subLevelIndex = subLevelIndex
  state.exp = 0
  updateExpRequired()
  // 给一些突破丹
  const pillId = getBreakthroughPillId(realmIndex)
  if (pillId) {
    state.breakthroughPills[pillId] = (state.breakthroughPills[pillId] || 0) + 20
  }
  unlockAll()
  recalcStats()
}

function skipToZhuji() { skipTo(1) }
function skipToJiedan() { skipTo(2) }
function skipToYuanying() { skipTo(3) }
function skipToHuashen() { skipTo(4) }

function unlockAll() {
  for (const f of ['alchemy', 'dungeon', 'events']) {
    if (!state.unlockedFeatures.includes(f)) state.unlockedFeatures.push(f)
  }
}

function learnBestTechnique() {
  const available = TECHNIQUES.filter(t => state.realmIndex >= t.minRealm)
  const best = available[available.length - 1]
  if (best) { state.techniqueId = best.id }
}

function unlockAllAchievements() {
  for (const a of ACHIEVEMENTS) {
    if (!state.achievements.includes(a.id)) state.achievements.push(a.id)
  }
}

function learnAllSpells() {
  for (const s of SPELLS) {
    if (!state.learnedSpells.includes(s.id)) state.learnedSpells.push(s.id)
  }
}

function maxAllCave() {
  state.caveBuildings = { meat: 30, wood: 30, herb: 30, ore: 30, spirit: 20 }
}

function maxBody() {
  state.bodyLevel = BODY_REALMS.length
  recalcStats()
}

function addRandomNpc() {
  const sources = ['wander', 'dungeon', 'event', 'market', 'sect', 'tribulation']
  const source = sources[Math.floor(Math.random() * sources.length)]
  addNpc(source)
}

function addAllNpcTypes() {
  for (const source of ['sect', 'dungeon', 'tribulation', 'wander', 'market']) {
    addNpc(source)
  }
}

function clearSave() {
  _clearSave()
  location.reload()
}
</script>

<style scoped>
.debug-toggle {
  position: fixed;
  bottom: 10px;
  right: 10px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #333;
  color: #fff;
  border: 1px solid #555;
  font-size: 18px;
  cursor: pointer;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.debug-panel {
  position: fixed;
  bottom: 60px;
  right: 10px;
  background: #1a1a2e;
  border: 1px solid #ef5350;
  border-radius: 10px;
  padding: 12px;
  z-index: 1000;
  width: 200px;
  max-height: 80vh;
  overflow-y: auto;
}

.debug-title {
  font-size: 13px;
  color: #ef5350;
  margin-bottom: 8px;
  text-align: center;
  font-weight: bold;
}

.debug-section {
  font-size: 10px;
  color: #8a8a9a;
  margin-top: 6px;
  margin-bottom: 4px;
  padding-left: 4px;
  border-bottom: 1px solid #2a2a4a;
  padding-bottom: 2px;
}

.debug-btns {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.debug-btns button {
  background: #252540;
  color: #e0d5c0;
  border: 1px solid #3a3a5a;
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s;
}

.debug-btns button:active {
  background: #4fc3f7;
  color: #000;
}

.debug-btns button.danger {
  border-color: #ef5350;
  color: #ef5350;
}

.debug-btns button.danger:active {
  background: #ef5350;
  color: #fff;
}
</style>
