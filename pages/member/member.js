const storage = require('../../utils/storage')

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
    const member = storage.getMember()
    const reservations = storage.listReservations()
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
  goAdmin() {
    wx.navigateTo({ url: '/pages/admin/admin' })
  },
  saveMember() {
    const { name, school, grade, contact } = this.data.form
    if (!name || !school || !grade || !contact) {
      wx.showToast({ title: '请填写必填信息', icon: 'none' })
      return
    }
    const member = storage.saveMember(this.data.form)
    this.setData({ member })
    wx.showToast({ title: '会员资料已保存', icon: 'success' })
  }
})
