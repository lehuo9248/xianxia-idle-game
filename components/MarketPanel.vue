<template>
  <div class="market-panel">
    <div class="panel-title">坊市</div>
    <div class="panel-subtitle">买卖物品，互通有无</div>

    <!-- 坊市商品 -->
    <div class="section-title">坊市商品</div>
    <div class="item-list">
      <div
        v-for="item in marketItems"
        :key="item.id"
        class="item-card"
        :class="{ disabled: state.spiritStones < item.price }"
        @click="onBuy(item)"
      >
        <div class="item-header">
          <span class="item-name">{{ item.name }}</span>
          <span class="item-type">{{ getTypeName(item.type) }}</span>
        </div>
        <div class="item-desc">{{ item.desc }}</div>
        <div class="item-price">
          <span class="price-value">💎 {{ formatNumber(item.price) }}</span>
        </div>
      </div>
    </div>

    <!-- 出售材料 -->
    <div class="section-title">出售</div>
    <div class="sell-section">
      <div class="sell-row">
        <span>材料：{{ state.materials }}</span>
        <div class="sell-btns">
          <div class="sell-btn" @click="onSellMaterials(10)">卖10</div>
          <div class="sell-btn" @click="onSellMaterials(100)">卖100</div>
          <div class="sell-btn" @click="onSellAllMaterials">全卖</div>
        </div>
      </div>
      <div class="sell-row">
        <span>药草：{{ state.herbs || 0 }}</span>
        <div class="sell-btns">
          <div class="sell-btn" @click="onSellHerbs(10)">卖10</div>
          <div class="sell-btn" @click="onSellHerbs(100)">卖100</div>
          <div class="sell-btn" @click="onSellAllHerbs">全卖</div>
        </div>
      </div>
    </div>

    <!-- 结果提示 -->
    <div v-if="resultMsg" class="result-toast" :class="resultType">{{ resultMsg }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, formatNumber } from '../game/state.js'
import { getDailyMarketItems, buyMarketItem, sellMaterials, sellHerbs } from '../game/market.js'

const resultMsg = ref('')
const resultType = ref('success')

const marketItems = computed(() => getDailyMarketItems(state.realmIndex))

function getTypeName(type) {
  const names = { breakthrough: '突破丹', herb: '药草', material: '材料', liquid: '灵液', talisman: '符篆' }
  return names[type] || type
}

function onBuy(item) {
  if (state.spiritStones < item.price) {
    showResult('fail', '灵石不足')
    return
  }
  const result = buyMarketItem(state, item.id)
  showResult(result.success ? 'success' : 'fail', result.success ? `购买${item.name}成功！` : result.reason)
}

function onSellMaterials(amount) {
  const result = sellMaterials(state, amount)
  showResult(result.success ? 'success' : 'fail', result.success ? `出售成功，获得 ${result.gain} 灵石！` : result.reason)
}

function onSellAllMaterials() {
  if (state.materials <= 0) { showResult('fail', '没有材料'); return }
  onSellMaterials(state.materials)
}

function onSellHerbs(amount) {
  const result = sellHerbs(state, amount)
  showResult(result.success ? 'success' : 'fail', result.success ? `出售成功，获得 ${result.gain} 灵石！` : result.reason)
}

function onSellAllHerbs() {
  if ((state.herbs || 0) <= 0) { showResult('fail', '没有药草'); return }
  onSellHerbs(state.herbs)
}

function showResult(type, msg) {
  resultType.value = type
  resultMsg.value = msg
  setTimeout(() => { resultMsg.value = '' }, 2500)
}
</script>

<style scoped>
.market-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.panel-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
  text-align: center;
}

.panel-subtitle {
  font-size: 11px;
  color: var(--text-dim);
  text-align: center;
}

.section-title {
  font-size: 13px;
  color: var(--primary);
  letter-spacing: 1px;
}

.item-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.item-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.item-card:not(.disabled):active {
  border-color: var(--primary);
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.item-name {
  font-size: 14px;
  font-weight: bold;
  color: var(--text-ink);
}

.item-type {
  font-size: 10px;
  color: var(--text-dim);
  background: var(--bg-ink-light);
  padding: 2px 6px;
  border-radius: 4px;
}

.item-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.item-price {
  font-size: 14px;
  font-weight: bold;
  color: var(--gold);
}

.sell-section {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sell-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--text-ink);
}

.sell-btns {
  display: flex;
  gap: 6px;
}

.sell-btn {
  padding: 6px 10px;
  border-radius: 6px;
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  font-size: 11px;
  color: var(--text-ink);
  cursor: pointer;
}

.sell-btn:active {
  border-color: var(--primary);
}

.result-toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  z-index: 999;
  animation: fadeInUp 0.3s ease;
}

.result-toast.success {
  background: rgba(106, 171, 138, 0.9);
  color: #fff;
}

.result-toast.fail {
  background: rgba(196, 74, 74, 0.9);
  color: #fff;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateX(-50%) translateY(10px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}
</style>
