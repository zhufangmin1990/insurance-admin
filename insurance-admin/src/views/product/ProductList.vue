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
          <el-button type="primary" :icon="Plus">添加产品</el-button>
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
          <template #default>
            <el-button text type="primary" size="small">编辑</el-button>
            <el-button text type="danger" size="small">删除</el-button>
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
import { ElMessage } from 'element-plus'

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
