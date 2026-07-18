const { books } = require('../../data/books')
const storage = require('../../utils/storage')

Page({
  data: {
    book: null,
    form: {
      name: '',
      contact: '',
      note: ''
    }
  },
  onLoad(options) {
    const book = books.find((item) => item.id === options.id) || books[0]
    const member = storage.getMember()
    this.setData({
      book,
      form: {
        name: member ? member.name : '',
        contact: member ? member.contact : '',
        note: ''
      }
    })
  },
  onInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },
  reserveBook() {
    const { name, contact } = this.data.form
    if (!name || !contact) {
      wx.showToast({ title: '请填写姓名和联系方式', icon: 'none' })
      return
    }
    storage.createReservation({
      prefix: 'B',
      type: '图书预约',
      title: this.data.book.title,
      price: this.data.book.price,
      form: this.data.form
    })
    wx.showModal({
      title: '预约成功',
      content: '已生成预约单。当前版本不在线收款，请等待管理员确认库存与线下取书安排。',
      showCancel: false
    })
  },
  copyContact() {
    wx.setClipboardData({ data: getApp().globalData.wechatId })
  }
})
