const storage = require('../../utils/storage')

Page({
  data: {
    reservations: [],
    stats: { total: 0, pending: 0, completed: 0 }
  },
  onShow() {
    this.refresh()
  },
  refresh() {
    const reservations = storage.listReservations()
    this.setData({
      reservations,
      stats: {
        total: reservations.length,
        pending: reservations.filter((item) => item.status === 'pending').length,
        completed: reservations.filter((item) => item.status === 'completed').length
      }
    })
  },
  setStatus(event) {
    const { id, status } = event.currentTarget.dataset
    storage.updateReservationStatus(id, status)
    storage.addOperationLog(`预约 ${id} 状态更新为 ${storage.statusText[status] || status}`)
    this.refresh()
    wx.showToast({ title: '状态已更新', icon: 'success' })
  },
  exportOrders() {
    const text = this.data.reservations.map((item) => `${item.id}｜${item.type}｜${item.title}｜${item.statusText}｜${item.form.name}｜${item.form.contact}｜${item.createdAt}`).join('\n')
    wx.setClipboardData({ data: text || '暂无预约数据' })
  },
  clearOrders() {
    wx.showModal({
      title: '确认清空？',
      content: '仅建议在演示或测试后清空，本操作会删除本机预约记录。',
      success: (res) => {
        if (!res.confirm) return
        storage.clearDemoOrders()
        this.refresh()
      }
    })
  }
})
