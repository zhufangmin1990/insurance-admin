<template>
  <div class="claim-page">
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">💰 理赔记录（共 {{ store.claims.length }} 条）</span>
          <div class="header-right">
            <el-radio-group v-model="statusFilter" size="small">
              <el-radio-button value="">全部</el-radio-button>
              <el-radio-button value="pending">待处理</el-radio-button>
              <el-radio-button value="processing">处理中</el-radio-button>
              <el-radio-button value="paid">已赔付</el-radio-button>
            </el-radio-group>
          </div>
        </div>
      </template>
      <el-table :data="filteredClaims" stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="110" />
        <el-table-column label="客户" width="90">
          <template #default="{ row }">{{ store.getCustomerName(row.customerId) }}</template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column label="申请金额" width="110" align="right">
          <template #default="{ row }">{{ row.amount ? '¥' + row.amount.toLocaleString() : '-' }}</template>
        </el-table-column>
        <el-table-column label="申请日期" width="110">
          <template #default="{ row }">{{ row.claimDate || '-' }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTag(row.status)" size="small" effect="dark">
              {{ statusText[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="结案日期" width="110">
          <template #default="{ row }">{{ row.settleDate || '-' }}</template>
        </el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" size="small">审核</el-button>
            <el-button v-if="row.status === 'paid'" text type="success" size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useInsuranceStore } from '../../stores/insurance.js'

const store = useInsuranceStore()
const statusFilter = ref('')

const filteredClaims = computed(() => {
  if (!statusFilter.value) return store.claims
  return store.claims.filter(c => c.status === statusFilter.value)
})

const statusTag = (s) => ({ pending: 'info', processing: 'warning', paid: 'success' }[s])
const statusText = { pending: '待处理', processing: '处理中', paid: '已赔付' }
</script>

<style scoped>
.claim-page { max-width: 1200px; }
.table-card { border-radius: 8px; }
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-title { font-size: 15px; font-weight: 600; }
.header-right { display: flex; gap: 12px; align-items: center; }
</style>
