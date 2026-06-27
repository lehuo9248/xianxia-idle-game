<template>
  <div class="inventory-panel" ref="panelRef">
    <!-- 顶部信息 -->
    <div class="inv-header">
      <span class="inv-title">乾坤袋</span>
      <span class="inv-count">{{ usedSlots }}/{{ totalSlots }}</span>
    </div>

    <!-- 宫格 -->
    <div class="inv-grid" :style="gridStyle">
      <div
        v-for="cell in gridCells"
        :key="cell.index"
        class="inv-cell"
        :class="{ occupied: cell.item, selected: selectedIndex === cell.index }"
        @click="onCellClick(cell.index)"
        @dblclick="onCellDblClick(cell.index)"
      >
        <template v-if="cell.item">
          <span class="cell-icon">{{ cell.item.icon }}</span>
          <span v-if="cell.item.count > 1" class="cell-count">{{ cell.item.count }}</span>
        </template>
      </div>
    </div>

    <!-- 选中物品详情 -->
    <div v-if="selectedItem" class="item-detail">
      <div class="detail-header">
        <span class="detail-icon">{{ selectedItem.icon }}</span>
        <span class="detail-name">{{ selectedItem.name }}</span>
        <span v-if="selectedItem.count > 1" class="detail-count">×{{ selectedItem.count }}</span>
      </div>
      <div class="detail-desc">{{ selectedItem.desc }}</div>
      <div class="detail-actions">
        <div v-if="selectedItem.usable" class="action-btn" @click="onUse">使用</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, formatNumber } from '../game/state.js'
import { getTotalCapacity, useStorageBag, getBagInfo } from '../game/inventory.js'
import { BREAKTHROUGH_PILLS } from '../game/breakthroughPills.js'
import { EQUIP_TEMPLATES } from '../game/equipment.js'

const panelRef = ref(null)
const selectedIndex = ref(-1)

const totalSlots = computed(() => getTotalCapacity(state.storageBonusSlots))

// 自动铺满列数
const gridStyle = computed(() => ({
  gridTemplateColumns: 'repeat(auto-fill, minmax(42px, 1fr))',
  gap: '3px',
}))

// 构建所有物品
const allItems = computed(() => {
  const list = []
  if (state.herbs > 0) list.push({ icon: '🌿', name: '药草', count: state.herbs, desc: '炼制突破丹的材料', type: 'herb', usable: false })
  if (state.materials > 0) list.push({ icon: '🧪', name: '材料', count: state.materials, desc: '炼丹/制符材料', type: 'material', usable: false })
  if (state.spiritLiquid > 0) list.push({ icon: '💧', name: '灵液', count: state.spiritLiquid, desc: '肉身淬体', type: 'liquid', usable: false })
  for (const pillId in state.breakthroughPills) {
    const count = state.breakthroughPills[pillId]
    if (count > 0) {
      const pill = BREAKTHROUGH_PILLS.find(p => p.id === pillId)
      list.push({ icon: '💊', name: pill?.name || pillId, count, desc: pill?.desc || '', type: 'pill', usable: false })
    }
  }
  for (const bagId in state.inventoryBags) {
    const count = state.inventoryBags[bagId]
    if (count > 0) {
      const bag = getBagInfo(bagId)
      list.push({ icon: '💍', name: bag?.name || bagId, count, desc: bag?.desc || '', type: 'bag', id: bagId, usable: true })
    }
  }
  for (const slot in state.equipment) {
    const item = state.equipment[slot]
    if (item) {
      const template = EQUIP_TEMPLATES.find(t => t.id === item.templateId)
      list.push({ icon: '⚔️', name: template?.name || slot, count: 1, desc: `品质：${item.quality}`, type: 'equip', usable: false })
    }
  }
  return list
})

const usedSlots = computed(() => allItems.value.length)

// 构建宫格
const gridCells = computed(() => {
  const total = totalSlots.value
  const cells = []
  for (let i = 0; i < total; i++) {
    cells.push({ index: i, item: allItems.value[i] || null })
  }
  return cells
})

const selectedItem = computed(() => {
  if (selectedIndex.value < 0) return null
  return allItems.value[selectedIndex.value] || null
})

function onCellClick(index) {
  selectedIndex.value = selectedIndex.value === index ? -1 : index
}

function onCellDblClick(index) {
  const item = allItems.value[index]
  if (!item) return
  if (item.type === 'bag' && item.id) {
    useStorageBag(state, item.id)
    selectedIndex.value = -1
  }
}

function onUse() {
  if (!selectedItem.value) return
  if (selectedItem.value.type === 'bag' && selectedItem.value.id) {
    useStorageBag(state, selectedItem.value.id)
    selectedIndex.value = -1
  }
}
</script>

<style scoped>
.inventory-panel {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: calc(100vh - 200px);
  overflow: hidden;
}

.inv-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 4px;
}

.inv-title {
  font-size: 15px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
}

.inv-count {
  font-size: 11px;
  color: var(--text-dim);
}

/* 宫格 */
.inv-grid {
  display: grid;
  padding: 6px;
  background: var(--bg-ink);
  border-radius: 6px;
  width: 100%;
}

.inv-cell {
  aspect-ratio: 1;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
  min-width: 42px;
  min-height: 42px;
}

.inv-cell.occupied {
  border-color: var(--border-gold);
}

.inv-cell.selected {
  border-color: var(--gold);
  background: var(--glow-gold);
}

.cell-icon {
  font-size: 14px;
}

.cell-count {
  position: absolute;
  bottom: 0;
  right: 2px;
  font-size: 8px;
  font-weight: bold;
  color: var(--primary);
}

/* 物品详情 */
.item-detail {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: 8px;
  padding: 8px 10px;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.detail-icon {
  font-size: 16px;
}

.detail-name {
  font-size: 13px;
  font-weight: bold;
  color: var(--text-ink);
  flex: 1;
}

.detail-count {
  font-size: 11px;
  color: var(--primary);
}

.detail-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.detail-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  flex: 1;
  padding: 6px;
  border-radius: 6px;
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  font-size: 11px;
  color: var(--text-ink);
  text-align: center;
  cursor: pointer;
}

.action-btn:active {
  border-color: var(--primary);
}
</style>
