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
            <el-button type="primary" :icon="Plus" @click="openAddDialog">新增险单</el-button>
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
          <template #default="{ row }">
            <el-button text type="primary" size="small" @click="openViewDialog(row)">查看</el-button>
            <el-button text type="warning" size="small" @click="handleRenew(row)">续保</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 新增险单对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="新增险单"
      width="600px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        label-position="right"
        style="padding-right: 20px"
      >
        <el-form-item label="客户姓名" prop="customerId">
          <el-select
            v-model="form.customerId"
            placeholder="请选择客户"
            filterable
            style="width: 100%"
          >
            <el-option
              v-for="c in store.customers"
              :key="c.id"
              :label="`${c.name}（${c.phone}）`"
              :value="c.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="保险产品" prop="productId">
          <el-select
            v-model="form.productId"
            placeholder="请选择产品"
            filterable
            style="width: 100%"
            @change="onProductChange"
          >
            <el-option
              v-for="p in store.products"
              :key="p.id"
              :label="p.name"
              :value="p.id"
            />
          </el-select>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="保费" prop="premium">
              <el-input-number
                v-model="form.premium"
                :min="1"
                :max="99999999"
                :step="100"
                :precision="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="保额" prop="insuredAmount">
              <el-input-number
                v-model="form.insuredAmount"
                :min="1"
                :max="99999999"
                :step="10000"
                :precision="0"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="起期" prop="startDate">
              <el-date-picker
                v-model="form.startDate"
                type="date"
                placeholder="选择开始日期"
                value-format="YYYY-MM-DD"
                style="width: 100%"
                @change="onStartDateChange"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="止期" prop="endDate">
              <el-date-picker
                v-model="form.endDate"
                type="date"
                placeholder="选择结束日期"
                value-format="YYYY-MM-DD"
                style="width: 100%"
                :disabled-date="disableEndDate"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="险单状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="active">生效中</el-radio>
            <el-radio value="pending">待生效</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">确认新增</el-button>
      </template>
    </el-dialog>

    <!-- 查看险单详情对话框 -->
    <el-dialog
      v-model="viewVisible"
      title="险单详情"
      width="600px"
      :close-on-click-modal="false"
    >
      <template v-if="viewPolicy">
        <el-descriptions :column="2" border style="margin-bottom: 16px">
          <el-descriptions-item label="险单号" :span="2">{{ viewPolicy.policyNo }}</el-descriptions-item>
          <el-descriptions-item label="客户姓名">{{ store.getCustomerName(viewPolicy.customerId) }}</el-descriptions-item>
          <el-descriptions-item label="产品名称">{{ store.getProductName(viewPolicy.productId) }}</el-descriptions-item>
          <el-descriptions-item label="保费">¥{{ viewPolicy.premium.toLocaleString() }}</el-descriptions-item>
          <el-descriptions-item label="保额">¥{{ viewPolicy.insuredAmount.toLocaleString() }}</el-descriptions-item>
          <el-descriptions-item label="起期">{{ viewPolicy.startDate }}</el-descriptions-item>
          <el-descriptions-item label="止期">{{ viewPolicy.endDate }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="statusType(viewPolicy.status)" size="small" effect="plain">
              {{ store.getPolicyStatusText(viewPolicy.status) }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </template>
      <template #footer>
        <el-button @click="viewVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useInsuranceStore } from '../../stores/insurance.js'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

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

// ----- 新增险单 -----
const dialogVisible = ref(false)
const submitting = ref(false)
const formRef = ref(null)

const defaultForm = () => ({
  customerId: null,
  productId: null,
  premium: 1000,
  insuredAmount: 100000,
  startDate: '',
  endDate: '',
  status: 'active'
})

const form = reactive(defaultForm())

const rules = {
  customerId: [{ required: true, message: '请选择客户', trigger: 'change' }],
  productId: [{ required: true, message: '请选择产品', trigger: 'change' }],
  premium: [{ required: true, type: 'number', min: 1, message: '请输入有效的保费', trigger: 'blur' }],
  insuredAmount: [{ required: true, type: 'number', min: 1, message: '请输入有效的保额', trigger: 'blur' }],
  startDate: [{ required: true, message: '请选择起期', trigger: 'change' }],
  endDate: [{ required: true, message: '请选择止期', trigger: 'change' }]
}

function openAddDialog() {
  Object.assign(form, defaultForm())
  dialogVisible.value = true
}

function onProductChange(productId) {
  const product = store.products.find(p => p.id === productId)
  if (product) {
    form.premium = product.price
  }
}

function onStartDateChange(val) {
  if (val && !form.endDate) {
    const d = new Date(val)
    d.setFullYear(d.getFullYear() + 1)
    form.endDate = d.toISOString().slice(0, 10)
  }
}

function disableEndDate(time) {
  if (!form.startDate) return false
  const start = new Date(form.startDate)
  start.setHours(0, 0, 0, 0)
  return time.getTime() <= start.getTime()
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  await new Promise(resolve => setTimeout(resolve, 300))

  store.addPolicy({ ...form })
  ElMessage.success('险单新增成功')

  submitting.value = false
  dialogVisible.value = false
}

// ----- 查看详情 -----
const viewVisible = ref(false)
const viewPolicy = ref(null)

function openViewDialog(row) {
  viewPolicy.value = row
  viewVisible.value = true
}

// ----- 续保 -----
function handleRenew(row) {
  Object.assign(form, defaultForm())
  form.customerId = row.customerId
  form.productId = row.productId
  form.premium = row.premium
  form.insuredAmount = row.insuredAmount
  form.startDate = row.endDate
  // 止期默认 endDate + 1年
  const d = new Date(row.endDate)
  d.setFullYear(d.getFullYear() + 1)
  form.endDate = d.toISOString().slice(0, 10)
  form.status = 'active'
  dialogVisible.value = true
  ElMessage.info('已基于原险单填充续保信息，请确认后提交')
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
