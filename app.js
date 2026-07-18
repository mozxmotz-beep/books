App({
  globalData: {
    shopName: '校园书友铺',
    contactPhone: '138-0000-0000',
    wechatId: 'campus-book-helper',
    pickupAddress: '学校东门自习室旁取书点',
    paymentEnabled: false,
    memberLevels: [
      { name: '普通会员', threshold: 0, benefit: '登记后可预约图书、打印服务与到店自提' },
      { name: '书友会员', threshold: 99, benefit: '每月 1 次免费资料装订，二手书优先通知' },
      { name: '学霸会员', threshold: 299, benefit: '教材预订提醒、资料打印排队优先' }
    ]
  },
  onLaunch() {
    const member = wx.getStorageSync('memberProfile') || null
    if (!member) {
      wx.setStorageSync('memberProfile', null)
    }
  }
})
