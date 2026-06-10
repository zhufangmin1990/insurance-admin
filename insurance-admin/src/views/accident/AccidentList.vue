<template>
  <div class="accident-page">
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">🚨 出险记录（共 {{ store.accidents.length }} 条）</span>
          <el-button type="danger" :icon="Plus">新增出险</el-button>
        </div>
      </template>
      <el-table :data="store.accidents" stripe style="width: 100%">
        <el-table-column prop="id" label="编号" width="110" />
        <el-table-column label="客户" width="90">
          <template #default="{ row }">{{ store.getCustomerName(row.customerId) }}</template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="100" />
        <el-table-column prop="description" label="描述" min-width="220" show-overflow-tooltip />
        <el-table-column prop="accidentDate" label="出险日期" width="110" />
        <el-table-column label="预估损失" width="110" align="right">
          <template #default="{ row }">¥{{ row.estimatedLoss.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="statusTag(row.status)" size="small">
              {{ statusText[row.status] }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" size="small">处理</el-button>
            <el-button
              v-if="!hasClaim(row.id)"
              text
              type="success"
              size="small"
              @click="handleClaim(row)"
            >发起理赔</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { useInsuranceStore } from '../../stores/insurance.js'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const store = useInsuranceStore()

const statusTag = (s) => ({ pending: 'info', processing: 'warning', completed: 'success' }[s])
const statusText = { pending: '待处理', processing: '处理中', completed: '已完成' }

function hasClaim(accidentId) {
  return store.claims.some(c => c.accidentId === accidentId)
}

function handleClaim(row) {
  ElMessage.success(`已为出险「${row.id}」发起理赔流程`)
}
</script>

<style scoped>
.accident-page { max-width: 1200px; }
.table-card { border-radius: 8px; }
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-title { font-size: 15px; font-weight: 600; }
</style>
