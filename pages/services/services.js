const { services } = require('../../data/services')

Page({
  data: {
    services,
    activeService: services[0],
    form: {
      name: '',
      contact: '',
      requirement: ''
    }
  },
  onShow() {
    const member = wx.getStorageSync('memberProfile')
    if (member) {
      this.setData({
        'form.name': member.name,
        'form.contact': member.contact
      })
    }
  },
  selectService(event) {
    const activeService = services.find((item) => item.id === event.currentTarget.dataset.id) || services[0]
    this.setData({ activeService })
  },
  onInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },
  submitService() {
    const { name, contact, requirement } = this.data.form
    if (!name || !contact || !requirement) {
      wx.showToast({ title: '请补充完整服务需求', icon: 'none' })
      return
    }
    const orders = wx.getStorageSync('reservations') || []
    orders.unshift({
      id: `S${Date.now()}`,
      type: '服务预约',
      title: this.data.activeService.name,
      price: this.data.activeService.priceText,
      form: this.data.form,
      status: '待管理员确认',
      createdAt: new Date().toLocaleString()
    })
    wx.setStorageSync('reservations', orders)
    wx.showModal({
      title: '提交成功',
      content: '服务单已记录，请等待管理员联系确认费用、文件与取件时间。',
      showCancel: false
    })
    this.setData({ 'form.requirement': '' })
  }
})
