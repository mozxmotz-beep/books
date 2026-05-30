Page({
  data: {
    member: null,
    form: {
      name: '',
      school: '',
      grade: '',
      contact: '',
      needs: ''
    },
    reservations: [],
    levels: []
  },
  onShow() {
    const app = getApp()
    const member = wx.getStorageSync('memberProfile')
    const reservations = wx.getStorageSync('reservations') || []
    this.setData({
      member,
      form: member || this.data.form,
      reservations,
      levels: app.globalData.memberLevels
    })
  },
  onInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },
  saveMember() {
    const { name, school, grade, contact } = this.data.form
    if (!name || !school || !grade || !contact) {
      wx.showToast({ title: '请填写必填信息', icon: 'none' })
      return
    }
    const member = {
      ...this.data.form,
      memberNo: `M${Date.now()}`,
      joinedAt: new Date().toLocaleDateString()
    }
    wx.setStorageSync('memberProfile', member)
    this.setData({ member })
    wx.showToast({ title: '会员资料已保存', icon: 'success' })
  }
})
