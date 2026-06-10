// 模拟数据 - 保险后台管理系统

// 保险产品分类枚举
export const CATEGORIES = [
  { id: 1, name: '健康险', icon: 'Monitor' },
  { id: 2, name: '意外险', icon: 'Warning' },
  { id: 3, name: '寿险', icon: 'User' },
  { id: 4, name: '车险', icon: 'Van' },
  { id: 5, name: '家财险', icon: 'HomeFilled' },
  { id: 6, name: '旅行险', icon: 'Aim' },
]

// 保险产品
export const PRODUCTS = [
  { id: 1, name: '康健一生重疾险', categoryId: 1, description: '覆盖100种重大疾病，确诊即赔', price: 5800, status: 'online', saleCount: 15230, createdAt: '2025-01-15' },
  { id: 2, name: '安心医疗险', categoryId: 1, description: '住院医疗费用报销，最高600万保额', price: 3200, status: 'online', saleCount: 28450, createdAt: '2025-02-20' },
  { id: 3, name: '少儿综合健康险', categoryId: 1, description: '专为0-18岁儿童设计，涵盖门诊住院', price: 2600, status: 'online', saleCount: 8900, createdAt: '2025-03-10' },
  { id: 4, name: '出行无忧意外险', categoryId: 2, description: '全年交通意外保障，航班高铁全覆盖', price: 299, status: 'online', saleCount: 52300, createdAt: '2025-01-05' },
  { id: 5, name: '综合意外伤害险', categoryId: 2, description: '日常生活意外保障，工作生活两不误', price: 599, status: 'offline', saleCount: 18700, createdAt: '2025-04-01' },
  { id: 6, name: '运动意外险', categoryId: 2, description: '覆盖30+运动项目，健身达人必备', price: 199, status: 'online', saleCount: 12100, createdAt: '2025-05-12' },
  { id: 7, name: '盛世传家终身寿险', categoryId: 3, description: '终身保障，财富传承，保额递增', price: 12000, status: 'online', saleCount: 5600, createdAt: '2025-01-20' },
  { id: 8, name: '定期寿险优选版', categoryId: 3, description: '高性价比定期保障，家庭支柱首选', price: 1800, status: 'online', saleCount: 23100, createdAt: '2025-02-14' },
  { id: 9, name: '车损综合险', categoryId: 4, description: '车辆损失、盗抢、自燃全保障', price: 4500, status: 'online', saleCount: 34200, createdAt: '2025-03-01' },
  { id: 10, name: '第三者责任险', categoryId: 4, description: '高额三者保障，最高500万', price: 1200, status: 'online', saleCount: 41000, createdAt: '2025-03-15' },
  { id: 11, name: '家庭财产综合险', categoryId: 5, description: '房屋及室内财产全面保障', price: 800, status: 'offline', saleCount: 8900, createdAt: '2025-04-20' },
  { id: 12, name: '境外旅行险', categoryId: 6, description: '全球旅行保障，医疗救援服务', price: 150, status: 'online', saleCount: 67800, createdAt: '2025-05-01' },
]

// 客户
export const CUSTOMERS = [
  { id: 1001, name: '张伟', phone: '138****1234', idCard: '1101011990****1234', gender: '男', age: 35, email: 'zhangwei@email.com' },
  { id: 1002, name: '李芳', phone: '139****5678', idCard: '1101011992****5678', gender: '女', age: 32, email: 'lifang@email.com' },
  { id: 1003, name: '王强', phone: '137****9012', idCard: '1101011988****9012', gender: '男', age: 45, email: 'wangqiang@email.com' },
  { id: 1004, name: '赵敏', phone: '136****3456', idCard: '1101011995****3456', gender: '女', age: 28, email: 'zhaomin@email.com' },
  { id: 1005, name: '孙浩', phone: '135****7890', idCard: '1101011985****7890', gender: '男', age: 50, email: 'sunhao@email.com' },
  { id: 1006, name: '周婷', phone: '134****2345', idCard: '1101011993****2345', gender: '女', age: 30, email: 'zhouting@email.com' },
  { id: 1007, name: '刘洋', phone: '133****6789', idCard: '1101011991****6789', gender: '男', age: 33, email: 'liuyang@email.com' },
  { id: 1008, name: '陈丽', phone: '132****0123', idCard: '1101011989****0123', gender: '女', age: 41, email: 'chenli@email.com' },
]

// 险单状态
export const POLICY_STATUS = {
  active: '生效中',
  expired: '已到期',
  terminated: '已终止',
  pending: '待生效',
}

// 险单
export const POLICIES = [
  { id: 'P20250001', customerId: 1001, productId: 1, policyNo: 'INS20250001001', status: 'active', startDate: '2025-02-01', endDate: '2026-02-01', premium: 5800, insuredAmount: 500000 },
  { id: 'P20250002', customerId: 1001, productId: 4, policyNo: 'INS20250001002', status: 'active', startDate: '2025-03-01', endDate: '2026-03-01', premium: 299, insuredAmount: 1000000 },
  { id: 'P20250003', customerId: 1002, productId: 2, policyNo: 'INS20250002001', status: 'active', startDate: '2025-04-15', endDate: '2026-04-15', premium: 3200, insuredAmount: 6000000 },
  { id: 'P20250004', customerId: 1002, productId: 7, policyNo: 'INS20250002002', status: 'active', startDate: '2025-05-01', endDate: '2095-05-01', premium: 12000, insuredAmount: 1000000 },
  { id: 'P20250005', customerId: 1003, productId: 8, policyNo: 'INS20250003001', status: 'active', startDate: '2025-03-20', endDate: '2035-03-20', premium: 1800, insuredAmount: 2000000 },
  { id: 'P20250006', customerId: 1003, productId: 9, policyNo: 'INS20250003002', status: 'active', startDate: '2025-04-01', endDate: '2026-04-01', premium: 4500, insuredAmount: 150000 },
  { id: 'P20250007', customerId: 1004, productId: 3, policyNo: 'INS20250004001', status: 'active', startDate: '2025-06-01', endDate: '2026-06-01', premium: 2600, insuredAmount: 300000 },
  { id: 'P20250008', customerId: 1005, productId: 2, policyNo: 'INS20250005001', status: 'expired', startDate: '2024-01-01', endDate: '2025-01-01', premium: 3200, insuredAmount: 6000000 },
  { id: 'P20250009', customerId: 1005, productId: 8, policyNo: 'INS20250005002', status: 'active', startDate: '2025-06-15', endDate: '2035-06-15', premium: 1800, insuredAmount: 2000000 },
  { id: 'P20250010', customerId: 1006, productId: 12, policyNo: 'INS20250006001', status: 'active', startDate: '2025-07-10', endDate: '2025-07-25', premium: 150, insuredAmount: 500000 },
  { id: 'P20250011', customerId: 1007, productId: 5, policyNo: 'INS20250007001', status: 'terminated', startDate: '2024-08-01', endDate: '2025-08-01', premium: 599, insuredAmount: 500000 },
  { id: 'P20250012', customerId: 1008, productId: 10, policyNo: 'INS20250008001', status: 'pending', startDate: '2025-08-01', endDate: '2026-08-01', premium: 1200, insuredAmount: 5000000 },
  { id: 'P20250013', customerId: 1008, productId: 6, policyNo: 'INS20250008002', status: 'active', startDate: '2025-07-01', endDate: '2026-07-01', premium: 199, insuredAmount: 200000 },
  { id: 'P20250014', customerId: 1004, productId: 12, policyNo: 'INS20250004002', status: 'active', startDate: '2025-08-05', endDate: '2025-08-15', premium: 150, insuredAmount: 500000 },
  { id: 'P20250015', customerId: 1006, productId: 1, policyNo: 'INS20250006002', status: 'pending', startDate: '2025-09-01', endDate: '2026-09-01', premium: 5800, insuredAmount: 500000 },
]

// 出险记录
export const ACCIDENTS = [
  { id: 'A20250001', policyId: 'P20250006', customerId: 1003, accidentDate: '2025-08-15', type: '交通事故', description: '车辆追尾，后保险杠损坏', location: '北京市朝阳区建国路', status: 'processing', estimatedLoss: 8000 },
  { id: 'A20250002', policyId: 'P20250011', customerId: 1007, accidentDate: '2025-07-20', type: '意外伤害', description: '运动时扭伤脚踝，医院就诊', location: '上海市浦东新区', status: 'completed', estimatedLoss: 1500 },
  { id: 'A20250003', policyId: 'P20250001', customerId: 1001, accidentDate: '2025-09-01', type: '疾病', description: '确诊甲状腺癌，已住院治疗', location: '广州市天河区中山三院', status: 'pending', estimatedLoss: 150000 },
  { id: 'A20250004', policyId: 'P20250005', customerId: 1003, accidentDate: '2025-06-10', type: '意外伤害', description: '楼梯摔倒导致手臂骨折', location: '深圳市南山区', status: 'completed', estimatedLoss: 25000 },
  { id: 'A20250005', policyId: 'P20250003', customerId: 1002, accidentDate: '2025-08-28', type: '疾病', description: '急性阑尾炎手术住院', location: '成都市武侯区华西医院', status: 'processing', estimatedLoss: 35000 },
  { id: 'A20250006', policyId: 'P20250009', customerId: 1005, accidentDate: '2025-09-05', type: '疾病', description: '冠心病介入治疗', location: '北京市海淀区阜外医院', status: 'pending', estimatedLoss: 120000 },
]

// 理赔记录
export const CLAIMS = [
  { id: 'C20250001', accidentId: 'A20250002', policyId: 'P20250011', customerId: 1007, claimDate: '2025-07-25', amount: 1200, status: 'paid', description: '运动意外门诊医疗费用报销', settleDate: '2025-08-01' },
  { id: 'C20250002', accidentId: 'A20250004', policyId: 'P20250005', customerId: 1003, claimDate: '2025-06-15', amount: 18000, status: 'paid', description: '骨折住院医疗费用及伤残赔付', settleDate: '2025-07-10' },
  { id: 'C20250003', accidentId: 'A20250001', policyId: 'P20250006', customerId: 1003, claimDate: '2025-08-20', amount: 6000, status: 'processing', description: '车损维修费用理赔', settleDate: null },
  { id: 'C20250004', accidentId: 'A20250005', policyId: 'P20250003', customerId: 1002, claimDate: '2025-09-01', amount: 28000, status: 'pending', description: '急性阑尾炎住院费用理赔', settleDate: null },
  { id: 'C20250005', accidentId: 'A20250003', policyId: 'P20250001', customerId: 1001, claimDate: null, amount: null, status: 'pending', description: '重疾确诊理赔待提交', settleDate: null },
  { id: 'C20250006', accidentId: 'A20250006', policyId: 'P20250009', customerId: 1005, claimDate: null, amount: null, status: 'pending', description: '冠心病理赔待处理', settleDate: null },
]

// 根据ID查找关联数据的工具函数
export function findProduct(id) {
  return PRODUCTS.find(p => p.id === id)
}

export function findCustomer(id) {
  return CUSTOMERS.find(c => c.id === id)
}

export function findCategory(id) {
  return CATEGORIES.find(c => c.id === id)
}

export function findPolicy(id) {
  return POLICIES.find(p => p.id === id)
}
