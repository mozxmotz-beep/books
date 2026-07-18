const { books, categories } = require('../../data/books')

Page({
  data: {
    books,
    categories,
    filteredBooks: books,
    activeCategory: '全部',
    keyword: ''
  },
  onKeyword(event) {
    this.setData({ keyword: event.detail.value }, () => this.filterBooks())
  },
  selectCategory(event) {
    this.setData({ activeCategory: event.currentTarget.dataset.category }, () => this.filterBooks())
  },
  filterBooks() {
    const keyword = this.data.keyword.trim().toLowerCase()
    const activeCategory = this.data.activeCategory
    const filteredBooks = this.data.books.filter((book) => {
      const matchCategory = activeCategory === '全部' || book.category === activeCategory
      const matchKeyword = !keyword || [book.title, book.author, book.category, book.description].join(' ').toLowerCase().includes(keyword)
      return matchCategory && matchKeyword
    })
    this.setData({ filteredBooks })
  },
  openBook(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` })
  }
})
