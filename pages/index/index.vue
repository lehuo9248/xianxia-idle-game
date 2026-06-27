<template>
  <div class="game-container">
    <!-- 角色创建 -->
    <CharacterCreation v-if="!state.characterCreated" @start="onCharacterCreated" />

    <!-- 主游戏界面 -->
    <template v-if="state.characterCreated">
      <!-- 顶部导航 -->
      <div class="nav-bar">
        <div class="nav-title">凡人修仙传</div>
        <div class="nav-subtitle">{{ state.playerName }} · {{ getRootName() }}</div>
        <div class="theme-toggle" @click="toggleTheme" :title="isDark ? '切换亮色' : '切换暗色'">
          {{ isDark ? '☀️' : '🌙' }}
        </div>
      </div>

      <!-- 资源栏 -->
      <ResourceBar />

      <!-- 三栏布局 -->
      <div class="main-layout">
        <!-- 左侧 Tab -->
        <div class="side-tabs left-tabs">
          <div
            v-for="tab in leftTabs"
            :key="tab.id"
            class="side-tab"
            :class="{ active: currentTab === tab.id, locked: tab.locked }"
            @click="switchTab(tab.id, tab.locked)"
          >
            <span class="side-tab-icon">{{ tab.icon }}</span>
            <span class="side-tab-label">{{ tab.label }}</span>
          </div>
        </div>

        <!-- 中间主区域 -->
        <div class="center-area">
          <!-- 内容面板 -->
          <div class="content-panel">
            <AttributePanel v-if="currentTab === 'attribute'" />
            <CultivationPanel v-if="currentTab === 'cultivation'" />
            <InternalPanel v-if="currentTab === 'internal'" />
            <TechniquePanel v-if="currentTab === 'technique'" />
            <SectPanel v-if="currentTab === 'sect'" />
            <SpellPanel v-if="currentTab === 'spell'" />
            <EquipmentPanel v-if="currentTab === 'equipment'" />
            <CavePanel v-if="currentTab === 'cave'" />
            <BodyPanel v-if="currentTab === 'body'" />
            <TalismanPanel v-if="currentTab === 'talisman'" />
            <MarketPanel v-if="currentTab === 'market'" />
            <InventoryPanel v-if="currentTab === 'inventory'" />
            <NpcPanel v-if="currentTab === 'npc'" />
            <CompanionPanel v-if="currentTab === 'companion'" />
            <AdventurePanel v-if="currentTab === 'adventure'" />
            <AlchemyPanel v-if="currentTab === 'alchemy'" />
            <DungeonPanel v-if="currentTab === 'dungeon'" />
            <AchievementPanel v-if="currentTab === 'achievement'" />
          </div>
        </div>

        <!-- 右侧 Tab -->
        <div class="side-tabs right-tabs">
          <div
            v-for="tab in rightTabs"
            :key="tab.id"
            class="side-tab"
            :class="{ active: currentTab === tab.id, locked: tab.locked }"
            @click="switchTab(tab.id, tab.locked)"
          >
            <span class="side-tab-icon">{{ tab.icon }}</span>
            <span class="side-tab-label">{{ tab.label }}</span>
          </div>
        </div>
      </div>
    </template>

    <!-- 弹窗层 -->
    <EventModal v-if="state.currentEvent" />
    <TribulationPanel v-if="state.tribulation" />

    <div v-if="state.newAchievement" class="modal-mask" @click="dismissAchievement">
      <div class="modal-box achievement-modal" @click.stop>
        <div class="ach-popup-icon">{{ state.newAchievement.icon }}</div>
        <div class="ach-popup-label">成就解锁！</div>
        <div class="ach-popup-name">{{ state.newAchievement.name }}</div>
        <div class="ach-popup-desc">{{ state.newAchievement.desc }}</div>
        <div class="ach-popup-reward">永久加成：{{ state.newAchievement.rewardDesc }}</div>
        <div class="modal-btn gold" @click="dismissAchievement">太棒了！</div>
      </div>
    </div>

    <div v-if="state.offlineGain" class="modal-mask" @click="dismissOfflineGain">
      <div class="modal-box" @click.stop>
        <div class="modal-title">离线收益</div>
        <div class="modal-desc">你离线修炼了 {{ formatTime(state.offlineGain.offlineSeconds) }}</div>
        <div class="offline-gains">
          <div class="gain-item">修为 +{{ formatNumber(state.offlineGain.offlineExp) }}</div>
          <div class="gain-item">灵石 +{{ formatNumber(state.offlineGain.offlineStones) }}</div>
        </div>
        <div class="modal-btn" @click="dismissOfflineGain">收取</div>
      </div>
    </div>

    <DebugPanel />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, dismissOfflineGain, dismissAchievement, createCharacter, formatNumber } from '../../game/state.js'
import { getRootById } from '../../game/spiritRoot.js'
import { getTechniqueById } from '../../game/techniques.js'
import CharacterCreation from '../../components/CharacterCreation.vue'
import ResourceBar from '../../components/ResourceBar.vue'
import CultivationPanel from '../../components/CultivationPanel.vue'
import InternalPanel from '../../components/InternalPanel.vue'
import TechniquePanel from '../../components/TechniquePanel.vue'
import SectPanel from '../../components/SectPanel.vue'
import SpellPanel from '../../components/SpellPanel.vue'
import AttributePanel from '../../components/AttributePanel.vue'
import EquipmentPanel from '../../components/EquipmentPanel.vue'
import CavePanel from '../../components/CavePanel.vue'
import BodyPanel from '../../components/BodyPanel.vue'
import TalismanPanel from '../../components/TalismanPanel.vue'
import AlchemyPanel from '../../components/AlchemyPanel.vue'
import DungeonPanel from '../../components/DungeonPanel.vue'
import MarketPanel from '../../components/MarketPanel.vue'
import NpcPanel from '../../components/NpcPanel.vue'
import CompanionPanel from '../../components/CompanionPanel.vue'
import AdventurePanel from '../../components/AdventurePanel.vue'
import InventoryPanel from '../../components/InventoryPanel.vue'
import AchievementPanel from '../../components/AchievementPanel.vue'
import EventModal from '../../components/EventModal.vue'
import TribulationPanel from '../../components/TribulationPanel.vue'
import DebugPanel from '../../components/DebugPanel.vue'

const currentTab = ref('cultivation')
const isDark = ref(localStorage.getItem('theme') !== 'light')

function toggleTheme() {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  document.documentElement.classList.toggle('light', !isDark.value)
}

// 初始化主题
if (!isDark.value) {
  document.documentElement.classList.add('light')
}

const spiritRoot = computed(() => getRootById(state.spiritRootId))
const technique = computed(() => getTechniqueById(state.techniqueId))

// 左侧 Tab：修炼相关
const leftTabs = computed(() => [
  { id: 'attribute', label: '属性', icon: '📊', locked: false },
  { id: 'cultivation', label: '修炼', icon: '🧘', locked: false },
  { id: 'internal', label: '内修', icon: '🔮', locked: false },
  { id: 'technique', label: '功法', icon: '📖', locked: false },
  { id: 'sect', label: '门派', icon: '🏛️', locked: false },
  { id: 'spell', label: '法术', icon: '⚡', locked: false },
  { id: 'inventory', label: '乾坤袋', icon: '👜', locked: false },
  { id: 'npc', label: '修仙界', icon: '👥', locked: false },
])

// 右侧 Tab：养成相关
const rightTabs = computed(() => [
  { id: 'equipment', label: '装备', icon: '⚔️', locked: false },
  { id: 'cave', label: '洞府', icon: '🏠', locked: false },
  { id: 'body', label: '肉身', icon: '💪', locked: false },
  { id: 'talisman', label: '符篆', icon: '📜', locked: false },
  { id: 'companion', label: '道侣', icon: '💕', locked: false },
  { id: 'adventure', label: '历练', icon: '🗺️', locked: false },
  { id: 'market', label: '坊市', icon: '🏪', locked: false },
  { id: 'alchemy', label: '炼丹', icon: '⚗️', locked: !state.unlockedFeatures.includes('alchemy') },
  { id: 'dungeon', label: '秘境', icon: '🏚️', locked: !state.unlockedFeatures.includes('dungeon') },
  { id: 'achievement', label: '成就', icon: '🏆', locked: false },
])

function switchTab(id, locked) {
  if (locked) return
  currentTab.value = id
}

function formatTime(seconds) {
  if (seconds >= 3600) {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    return `${h}小时${m}分钟`
  }
  if (seconds >= 60) {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}分钟${s}秒`
  }
  return `${seconds}秒`
}

function onCharacterCreated(options) {
  createCharacter(options)
}

function getRootName() {
  const root = getRootById(state.spiritRootId)
  return root ? root.name : ''
}
</script>

<style scoped>
.game-container {
  min-height: 100vh;
  background: var(--bg-ink);
  position: relative;
  overflow: hidden;
}

/* 顶部导航 */
.nav-bar {
  padding: 36px 20px 10px;
  text-align: center;
  position: relative;
}

.nav-bar::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 15%;
  right: 15%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-gold), transparent);
}

.nav-title {
  font-size: 20px;
  font-weight: 900;
  color: var(--primary);
  letter-spacing: 8px;
  text-shadow: 0 0 30px var(--glow-gold);
}

.nav-subtitle {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 3px;
  letter-spacing: 2px;
}

.theme-toggle {
  position: absolute;
  top: 40px;
  right: 16px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  transition: all 0.2s;
}

.theme-toggle:active {
  transform: scale(0.9);
}

/* 三栏布局 */
.main-layout {
  display: flex;
  gap: 0;
  padding: 6px 4px;
  min-height: calc(100vh - 140px);
}

/* 侧边 Tab */
.side-tabs {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 110px;
  flex-shrink: 0;
  padding: 4px 4px;
}

.side-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 4px 6px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  cursor: pointer;
  transition: all 0.2s;
}

.side-tab:active {
  transform: scale(0.95);
}

.side-tab.active {
  background: var(--bg-card-hover);
  border-color: var(--primary);
  box-shadow: 0 0 8px var(--glow-gold);
}

.side-tab.locked {
  opacity: 0.2;
  cursor: not-allowed;
}

.side-tab-icon {
  font-size: 30px;
  line-height: 1;
}

.side-tab-label {
  font-size: 18px;
  color: var(--text-dim);
  margin-top: 3px;
  white-space: nowrap;
}

.side-tab.active .side-tab-label {
  color: var(--primary);
}

/* 中间区域 */
.center-area {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 0 6px;
}

/* 内容面板 */
.content-panel {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 20px;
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
  max-width: 340px;
  text-align: center;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.6), 0 0 30px var(--glow-gold);
}

.modal-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 8px;
  letter-spacing: 2px;
}

.modal-desc {
  font-size: 13px;
  color: var(--text-ink);
  margin-bottom: 16px;
  line-height: 1.6;
}

.offline-gains {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.gain-item {
  font-size: 15px;
  color: var(--jade);
  font-weight: bold;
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
  letter-spacing: 2px;
}

.modal-btn.gold {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
}

/* 成就弹窗 */
.achievement-modal {
  border-color: var(--border-gold);
  box-shadow: 0 10px 50px var(--glow-gold);
}

.ach-popup-icon {
  font-size: 48px;
  margin-bottom: 8px;
}

.ach-popup-label {
  font-size: 12px;
  color: var(--text-dim);
  letter-spacing: 2px;
}

.ach-popup-name {
  font-size: 22px;
  font-weight: bold;
  color: var(--primary);
  margin: 4px 0;
  letter-spacing: 3px;
}

.ach-popup-desc {
  font-size: 13px;
  color: var(--text-ink);
  margin-bottom: 8px;
}

.ach-popup-reward {
  font-size: 12px;
  color: var(--jade);
  padding: 6px 14px;
  background: var(--glow-jade);
  border: 1px solid rgba(126, 196, 168, 0.2);
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 16px;
}

/* 移动端适配 */
@media (max-width: 600px) {
  .main-layout {
    flex-direction: column;
  }

  .side-tabs {
    flex-direction: row;
    width: 100%;
    overflow-x: auto;
    gap: 3px;
    padding: 4px 6px;
  }

  .side-tab {
    min-width: 60px;
    padding: 6px 4px 4px;
  }

  .side-tab-icon {
    font-size: 24px;
  }

  .side-tab-label {
    font-size: 14px;
  }

  .left-tabs {
    order: -1;
  }

  .right-tabs {
    order: 1;
  }

  .center-area {
    order: 0;
  }
}
</style>
