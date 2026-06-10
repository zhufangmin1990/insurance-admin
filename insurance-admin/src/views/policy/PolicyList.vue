<template>
  <div class="policy-page">
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">📄 客户险单列表（共 {{ store.policies.length }} 条）</span>
          <div class="header-right">
            <el-input
              v-model="searchQuery"
              placeholder="搜索险单号/客户..."
              clearable
              prefix-icon="Search"
              style="width: 240px"
            />
            <el-button type="primary" :icon="Plus">新增险单</el-button>
          </div>
        </div>
      </template>
      <el-table :data="filteredPolicies" stripe style="width: 100%">
        <el-table-column prop="policyNo" label="险单号" width="160" />
        <el-table-column label="客户姓名" width="100">
          <template #default="{ row }">{{ store.getCustomerName(row.customerId) }}</template>
        </el-table-column>
        <el-table-column label="产品" min-width="150">
          <template #default="{ row }">{{ store.getProductName(row.productId) }}</template>
        </el-table-column>
        <el-table-column label="保费" width="100" align="right">
          <template #default="{ row }">¥{{ row.premium.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column label="保额" width="120" align="right">
          <template #default="{ row }">¥{{ (row.insuredAmount / 10000).toFixed(0) }}万</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small" effect="plain">
              {{ store.getPolicyStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="起期" width="100">
          <template #default="{ row }">{{ row.startDate }}</template>
        </el-table-column>
        <el-table-column label="止期" width="100">
          <template #default="{ row }">{{ row.endDate }}</template>
        </el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default>
            <el-button text type="primary" size="small">查看</el-button>
            <el-button text type="warning" size="small">续保</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useInsuranceStore } from '../../stores/insurance.js'
import { Plus } from '@element-plus/icons-vue'

const store = useInsuranceStore()
const searchQuery = ref('')

const filteredPolicies = computed(() => {
  if (!searchQuery.value) return store.policies
  const q = searchQuery.value.toLowerCase()
  return store.policies.filter(p =>
    p.policyNo.toLowerCase().includes(q) ||
    store.getCustomerName(p.customerId).includes(q)
  )
})

function statusType(status) {
  return { active: 'success', expired: 'info', terminated: 'danger', pending: 'warning' }[status]
}
</script>

<style scoped>
.policy-page { max-width: 1200px; }
.table-card { border-radius: 8px; }
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-title { font-size: 15px; font-weight: 600; }
.header-right { display: flex; gap: 12px; align-items: center; }
</style>
