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

  // 添加产品
  function addProduct(product) {
    const maxId = products.value.reduce((max, p) => Math.max(max, p.id), 0)
    const now = new Date()
    const y = now.getFullYear()
    const m = String(now.getMonth() + 1).padStart(2, '0')
    const d = String(now.getDate()).padStart(2, '0')
    products.value.unshift({
      id: maxId + 1,
      name: product.name,
      categoryId: product.categoryId,
      description: product.description || '',
      price: product.price,
      status: product.status || 'offline',
      saleCount: product.saleCount || 0,
      createdAt: product.createdAt || `${y}-${m}-${d}`
    })
  }

  // 添加险单
  function addPolicy(policy) {
    // 生成 id: 取当前最大序号 +1
    let maxSeq = 0
    policies.value.forEach(p => {
      const match = p.id.match(/^P(\d{8})$/)
      if (match) maxSeq = Math.max(maxSeq, parseInt(match[1], 10))
    })
    const seq = String(maxSeq + 1).padStart(8, '0')
    const now = new Date()
    const y = now.getFullYear()
    const m = String(now.getMonth() + 1).padStart(2, '0')
    const d = String(now.getDate()).padStart(2, '0')
    policies.value.unshift({
      id: `P${seq}`,
      customerId: policy.customerId,
      productId: policy.productId,
      policyNo: `INS${y}${m}${d}${seq.slice(-4)}`,
      status: policy.status || 'active',
      startDate: policy.startDate,
      endDate: policy.endDate,
      premium: policy.premium,
      insuredAmount: policy.insuredAmount
    })
  }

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
    addProduct, addPolicy, toggleProductStatus, getProductsByCategory,
    getCategoryName, getProductName, getCustomerName, getPolicyStatusText
  }
})
