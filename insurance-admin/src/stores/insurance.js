import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  CATEGORIES, PRODUCTS, CUSTOMERS, POLICIES,
  ACCIDENTS, CLAIMS, POLICY_STATUS,
  findProduct, findCustomer, findCategory
} from '../mock/data.js'

export const useInsuranceStore = defineStore('insurance', () => {
  // 产品列表
  const products = ref([...PRODUCTS])
  const categories = ref([...CATEGORIES])

  // 上下架切换
  function toggleProductStatus(productId) {
    const product = products.value.find(p => p.id === productId)
    if (product) {
      product.status = product.status === 'online' ? 'offline' : 'online'
    }
  }

  // 按分类过滤产品
  function getProductsByCategory(categoryId) {
    if (categoryId === 0) return products.value
    return products.value.filter(p => p.categoryId === categoryId)
  }

  // 统计
  const stats = computed(() => ({
    totalProducts: products.value.length,
    onlineProducts: products.value.filter(p => p.status === 'online').length,
    totalPolicies: POLICIES.length,
    activePolicies: POLICIES.filter(p => p.status === 'active').length,
    totalAccidents: ACCIDENTS.length,
    pendingAccidents: ACCIDENTS.filter(a => a.status === 'pending').length,
    totalClaims: CLAIMS.length,
    paidClaims: CLAIMS.filter(c => c.status === 'paid').length,
    totalCustomers: CUSTOMERS.length
  }))

  // 获取关联数据
  const customers = ref([...CUSTOMERS])
  const policies = ref([...POLICIES])
  const accidents = ref([...ACCIDENTS])
  const claims = ref([...CLAIMS])

  function getCategoryName(id) {
    return findCategory(id)?.name || '未知'
  }
  function getProductName(id) {
    return findProduct(id)?.name || '未知'
  }
  function getCustomerName(id) {
    return findCustomer(id)?.name || '未知'
  }
  function getPolicyStatusText(status) {
    return POLICY_STATUS[status] || status
  }

  return {
    products, categories, customers, policies, accidents, claims,
    stats, POLICY_STATUS,
    toggleProductStatus, getProductsByCategory,
    getCategoryName, getProductName, getCustomerName, getPolicyStatusText
  }
})
