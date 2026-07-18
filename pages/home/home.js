const { books } = require('../../data/books')
const { services } = require('../../data/services')

Page({
  data: {
    featuredBooks: [],
    services: []
  },
  onLoad() {
    this.setData({
      featuredBooks: books.slice(0, 3),
      services
    })
  },
  goCatalog() {
    wx.switchTab({ url: '/pages/catalog/catalog' })
  },
  goMember() {
    wx.switchTab({ url: '/pages/member/member' })
  },
  goServices() {
    wx.switchTab({ url: '/pages/services/services' })
  },
  openBook(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` })
  }
})
