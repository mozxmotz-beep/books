const { complianceItems, launchChecklist, upgradeMilestones } = require('../../data/operations')

Page({
  data: {
    complianceItems,
    launchChecklist,
    upgradeMilestones,
    mvpSteps: [
      { title: '搭建图书与服务展示', desc: '上架教材、考试资料、二手书、打印装订等服务，明确“预约后确认”。' },
      { title: '学生会员登记', desc: '收集学校、年级、专业、联系方式和常用需求，沉淀私域用户。' },
      { title: '预约单流转', desc: '用户提交预约，管理员通过微信/电话确认库存、文件、取件时间和费用。' },
      { title: '线下履约记录', desc: '自提点交付图书或打印件，人工记录成交金额与会员权益。' }
    ],
    upgradeSteps: [
      { title: '办理经营主体', desc: '优先选择个体工商户或公司，经营范围覆盖图书零售、办公服务/打印等实际业务。' },
      { title: '申请微信支付商户号', desc: '准备营业执照、经营者证件、结算账户、客服电话、门店/线上场景资料。' },
      { title: '接入订单与支付', desc: '增加购物车、订单状态、支付回调、退款、对账和发货/自提核销。' },
      { title: '完善合规材料', desc: '补充隐私政策、用户协议、售后规则、出版物经营许可等可能涉及的资质。' }
    ]
  }
})
