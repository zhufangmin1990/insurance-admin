<template>
  <div class="product-page">
    <!-- 分类标签 -->
    <el-card shadow="hover" class="filter-card">
      <div class="category-bar">
        <el-tag
          :type="activeCategory === 0 ? 'primary' : 'info'"
          :effect="activeCategory === 0 ? 'dark' : 'plain'"
          @click="activeCategory = 0"
          class="cat-tag"
        >全部</el-tag>
        <el-tag
          v-for="cat in store.categories"
          :key="cat.id"
          :type="activeCategory === cat.id ? 'primary' : 'info'"
          :effect="activeCategory === cat.id ? 'dark' : 'plain'"
          @click="activeCategory = cat.id"
          class="cat-tag"
        >
          {{ cat.name }}
        </el-tag>
      </div>
    </el-card>

    <!-- 产品表格 -->
    <el-card shadow="hover" class="table-card">
      <template #header>
        <div class="card-header">
          <span class="card-title">📦 产品列表（共 {{ filteredProducts.length }} 个产品）</span>
          <el-button type="primary" :icon="Plus" @click="openAddDialog">添加产品</el-button>
        </div>
      </template>
      <el-table :data="filteredProducts" stripe style="width: 100%" @sort-change="handleSort">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="name" label="产品名称" min-width="160" />
        <el-table-column label="分类" width="100">
          <template #default="{ row }">{{ store.getCategoryName(row.categoryId) }}</template>
        </el-table-column>
        <el-table-column label="价格" width="100" sortable="custom" prop="price">
          <template #default="{ row }">¥{{ row.price.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column label="销量" width="90" sortable="custom" prop="saleCount" align="center">
          <template #default="{ row }">{{ (row.saleCount / 10000).toFixed(1) }}万</template>
        </el-table-column>
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-switch
              :model-value="row.status === 'online'"
              active-text="上架"
              inactive-text="下架"
              inline-prompt
              :active-value="true"
              :inactive-value="false"
              @change="handleToggle(row)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建日期" width="110" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" size="small" @click="openEditDialog(row)">编辑</el-button>
            <el-button text type="danger" size="small" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加 / 编辑产品对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑产品' : '添加产品'"
      width="580px"
      :close-on-click-modal="false"
      destroy-on-close
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="90px"
        label-position="right"
        style="padding-right: 20px"
      >
        <el-form-item label="产品名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入产品名称" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="产品分类" prop="categoryId">
          <el-select v-model="form.categoryId" placeholder="请选择分类" style="width: 100%">
            <el-option
              v-for="cat in store.categories"
              :key="cat.id"
              :label="cat.name"
              :value="cat.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="产品描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="3"
            placeholder="请输入产品描述，如保障范围、特色等"
          />
        </el-form-item>
        <el-form-item label="产品价格" prop="price">
          <el-input-number
            v-model="form.price"
            :min="1"
            :max="99999999"
            :step="100"
            :precision="0"
            style="width: 200px"
          />
          <span style="margin-left: 10px; color: #909399">元/年</span>
        </el-form-item>
        <el-form-item label="初始销量" prop="saleCount">
          <el-input-number
            v-model="form.saleCount"
            :min="0"
            :max="9999999"
            :step="100"
            :precision="0"
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="上架状态">
          <el-switch
            v-model="form.status"
            active-value="online"
            inactive-value="offline"
            active-text="上架"
            inactive-text="下架"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">确认{{ isEdit ? '保存' : '添加' }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useInsuranceStore } from '../../stores/insurance.js'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const store = useInsuranceStore()
const activeCategory = ref(0)
const sortKey = ref('')
const sortOrder = ref('')

const filteredProducts = computed(() => {
  let list = store.getProductsByCategory(activeCategory.value)
  if (sortKey.value && sortOrder.value) {
    list = [...list].sort((a, b) => {
      const av = a[sortKey.value]
      const bv = b[sortKey.value]
      return sortOrder.value === 'ascending' ? av - bv : bv - av
    })
  }
  return list
})

function handleSort({ prop, order }) {
  sortKey.value = prop
  sortOrder.value = order
}

function handleToggle(product) {
  store.toggleProductStatus(product.id)
  const newStatus = product.status === 'online' ? '上架' : '下架'
  ElMessage.success(`产品「${product.name}」已${newStatus}`)
}

// ----- 添加 / 编辑产品 -----
const dialogVisible = ref(false)
const isEdit = ref(false)
const editingId = ref(null)
const submitting = ref(false)
const formRef = ref(null)

const defaultForm = () => ({
  name: '',
  categoryId: null,
  description: '',
  price: 1000,
  saleCount: 0,
  status: 'offline'
})

const form = reactive(defaultForm())

const rules = {
  name: [
    { required: true, message: '请输入产品名称', trigger: 'blur' },
    { min: 2, max: 50, message: '名称长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择产品分类', trigger: 'change' }
  ],
  description: [
    { max: 500, message: '描述不能超过 500 个字符', trigger: 'blur' }
  ],
  price: [
    { required: true, type: 'number', min: 1, message: '请输入有效的价格', trigger: 'blur' }
  ]
}

function openAddDialog() {
  isEdit.value = false
  editingId.value = null
  Object.assign(form, defaultForm())
  dialogVisible.value = true
}

function openEditDialog(row) {
  isEdit.value = true
  editingId.value = row.id
  form.name = row.name
  form.categoryId = row.categoryId
  form.description = row.description || ''
  form.price = row.price
  form.saleCount = row.saleCount
  form.status = row.status
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300))

  if (isEdit.value) {
    const product = store.products.find(p => p.id === editingId.value)
    if (product) {
      product.name = form.name
      product.categoryId = form.categoryId
      product.description = form.description
      product.price = form.price
      product.saleCount = form.saleCount
      product.status = form.status
    }
    ElMessage.success(`产品「${form.name}」已更新`)
  } else {
    store.addProduct({ ...form })
    ElMessage.success(`产品「${form.name}」已添加`)
  }

  submitting.value = false
  dialogVisible.value = false
}

function handleDelete(row) {
  ElMessageBox.confirm(
    `确定要删除产品「${row.name}」吗？此操作不可恢复。`,
    '删除确认',
    { confirmButtonText: '删除', cancelButtonText: '取消', type: 'warning' }
  ).then(() => {
    const idx = store.products.findIndex(p => p.id === row.id)
    if (idx !== -1) {
      store.products.splice(idx, 1)
    }
    ElMessage.success(`产品「${row.name}」已删除`)
  }).catch(() => {})
}
</script>

<style scoped>
.product-page {
  max-width: 1200px;
}
.filter-card {
  margin-bottom: 16px;
  border-radius: 8px;
}
.category-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.cat-tag {
  cursor: pointer;
  font-size: 13px;
  padding: 0 14px;
  height: 30px;
  line-height: 30px;
}
.table-card {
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
</style>
