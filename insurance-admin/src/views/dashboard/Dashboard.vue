<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="16" class="stat-row">
      <el-col :xs="12" :sm="8" :md="6" v-for="stat in statCards" :key="stat.label">
        <el-card shadow="hover" class="stat-card" :style="{ borderTop: `3px solid ${stat.color}` }">
          <div class="stat-inner">
            <div>
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
            <el-icon :size="36" :style="{ color: stat.color }"><component :is="stat.icon" /></el-icon>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 快捷操作 -->
    <el-card class="section-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span class="card-title">📋 快捷操作</span>
        </div>
      </template>
      <el-row :gutter="16">
        <el-col :span="6" v-for="action in quickActions" :key="action.label">
          <el-button :icon="action.icon" class="quick-btn" @click="$router.push(action.path)">
            {{ action.label }}
          </el-button>
        </el-col>
      </el-row>
    </el-card>

    <!-- 最新出险 & 热门产品 -->
    <el-row :gutter="16">
      <el-col :span="14">
        <el-card class="section-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span class="card-title">🚨 最新出险记录</span>
              <el-link type="primary" :underline="false" @click="$router.push('/accidents')">查看全部</el-link>
            </div>
          </template>
          <el-table :data="recentAccidents" stripe style="width: 100%" size="small">
            <el-table-column prop="id" label="编号" width="110" />
            <el-table-column label="客户" width="100">
              <template #default="{ row }">{{ store.getCustomerName(row.customerId) }}</template>
            </el-table-column>
            <el-table-column prop="type" label="类型" width="90" />
            <el-table-column label="状态" width="90">
              <template #default="{ row }">
                <el-tag :type="statusTag(row.status)" size="small">{{ statusText(row.status) }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="accidentDate" label="日期" width="100" />
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="10">
        <el-card class="section-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <span class="card-title">🔥 热销产品 Top 5</span>
            </div>
          </template>
          <div v-for="(p, i) in topProducts" :key="p.id" class="top-product-item">
            <div class="top-rank" :class="`rank-${i + 1}`">{{ i + 1 }}</div>
            <div class="top-info">
              <div class="top-name">{{ p.name }}</div>
              <div class="top-sales">已售 {{ (p.saleCount / 10000).toFixed(1) }} 万份</div>
            </div>
            <div class="top-bar-bg">
              <div class="top-bar" :style="{ width: (p.saleCount / maxSale * 100) + '%' }"></div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useInsuranceStore } from '../../stores/insurance.js'
import { ACCIDENTS, PRODUCTS } from '../../mock/data.js'
import { Goods, Document, WarningFilled, Coin } from '@element-plus/icons-vue'

const store = useInsuranceStore()

const statCards = computed(() => [
  { label: '上线产品', value: store.stats.onlineProducts, icon: Goods, color: '#409eff' },
  { label: '生效险单', value: store.stats.activePolicies, icon: Document, color: '#67c23a' },
  { label: '待处理出险', value: store.stats.pendingAccidents, icon: WarningFilled, color: '#e6a23c' },
  { label: '已赔付', value: store.stats.paidClaims, icon: Coin, color: '#f56c6c' },
])

const quickActions = [
  { label: '产品管理', icon: Goods, path: '/products' },
  { label: '险单管理', icon: Document, path: '/policies' },
  { label: '出险记录', icon: WarningFilled, path: '/accidents' },
  { label: '理赔记录', icon: Coin, path: '/claims' },
]

const recentAccidents = ACCIDENTS.slice().sort((a, b) => b.id.localeCompare(a.id)).slice(0, 5)

const topProducts = PRODUCTS.filter(p => p.status === 'online').sort((a, b) => b.saleCount - a.saleCount).slice(0, 5)
const maxSale = Math.max(...topProducts.map(p => p.saleCount))

function statusTag(status) {
  return { pending: 'info', processing: 'warning', completed: 'success' }[status] || 'info'
}
function statusText(status) {
  return { pending: '待处理', processing: '处理中', completed: '已完成' }[status] || status
}
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
}
.stat-row {
  margin-bottom: 16px;
}
.stat-card {
  border-radius: 8px;
}
.stat-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
}
.stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 4px;
}
.section-card {
  margin-bottom: 16px;
  border-radius: 8px;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
}
.quick-btn {
  width: 100%;
  height: 50px;
  font-size: 15px;
  border-radius: 8px;
}
.top-product-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
}
.top-rank {
  width: 22px;
  height: 22px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  background: #c0c4cc;
  flex-shrink: 0;
}
.rank-1 { background: linear-gradient(135deg, #f5af19, #f12711); }
.rank-2 { background: linear-gradient(135deg, #a8c0ff, #3f2b96); }
.rank-3 { background: linear-gradient(135deg, #f093fb, #f5576c); }
.top-info { flex: 1; min-width: 0; }
.top-name { font-size: 13px; font-weight: 500; }
.top-sales { font-size: 11px; color: #909399; }
.top-bar-bg { width: 60px; height: 6px; background: #ebeef5; border-radius: 3px; flex-shrink: 0; }
.top-bar { height: 100%; background: linear-gradient(90deg, #409eff, #79bbff); border-radius: 3px; transition: width 0.6s; }
</style>
