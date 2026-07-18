const KEYS = {
  member: 'memberProfile',
  reservations: 'reservations',
  operationLog: 'operationLog'
}

const statusText = {
  pending: '待管理员确认',
  contacted: '已联系学生',
  ready: '待到店自提',
  completed: '已线下完成',
  cancelled: '已取消'
}

function getMember() {
  return wx.getStorageSync(KEYS.member) || null
}

function saveMember(profile) {
  const member = {
    ...profile,
    memberNo: profile.memberNo || `M${Date.now()}`,
    joinedAt: profile.joinedAt || new Date().toLocaleDateString()
  }
  wx.setStorageSync(KEYS.member, member)
  return member
}

function listReservations() {
  return wx.getStorageSync(KEYS.reservations) || []
}

function createReservation(payload) {
  const reservations = listReservations()
  const reservation = {
    id: `${payload.prefix || 'R'}${Date.now()}`,
    status: 'pending',
    statusText: statusText.pending,
    createdAt: new Date().toLocaleString(),
    ...payload
  }
  reservations.unshift(reservation)
  wx.setStorageSync(KEYS.reservations, reservations)
  return reservation
}

function updateReservationStatus(id, status) {
  const reservations = listReservations().map((item) => {
    if (item.id !== id) return item
    return {
      ...item,
      status,
      statusText: statusText[status] || status,
      updatedAt: new Date().toLocaleString()
    }
  })
  wx.setStorageSync(KEYS.reservations, reservations)
  return reservations
}

function clearDemoOrders() {
  wx.setStorageSync(KEYS.reservations, [])
}

function addOperationLog(content) {
  const logs = wx.getStorageSync(KEYS.operationLog) || []
  logs.unshift({ id: `L${Date.now()}`, content, createdAt: new Date().toLocaleString() })
  wx.setStorageSync(KEYS.operationLog, logs.slice(0, 50))
}

module.exports = {
  statusText,
  getMember,
  saveMember,
  listReservations,
  createReservation,
  updateReservationStatus,
  clearDemoOrders,
  addOperationLog
}
