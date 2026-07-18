const services = [
  {
    id: 's001',
    name: '资料打印',
    icon: '🖨️',
    priceText: '黑白 0.15 元/面起',
    tags: ['课件', '论文', '错题本'],
    description: '支持 A4 黑白/彩色打印、双面打印、加急排队。线上提交需求，线下确认文件与费用。'
  },
  {
    id: 's002',
    name: '教材预订',
    icon: '📚',
    priceText: '登记后报价',
    tags: ['班级团购', '到货提醒'],
    description: '收集课程教材需求，达到数量后统一询价，适合班级、社团批量订书。'
  },
  {
    id: 's003',
    name: '二手书寄售',
    icon: '♻️',
    priceText: '成交后服务费',
    tags: ['毕业季', '闲置回血'],
    description: '登记书名、成色与期望价，到店核验后上架展示，成交后通知结算。'
  },
  {
    id: 's004',
    name: '资料装订',
    icon: '📎',
    priceText: '2 元/本起',
    tags: ['胶装', '骑马钉', '封面'],
    description: '适合论文初稿、课程报告、复习资料汇编，可与打印服务组合预约。'
  }
]

module.exports = {
  services
}
