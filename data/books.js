const books = [
  {
    id: 'b001',
    title: '高等数学同步辅导与习题全解',
    author: '校园教研组',
    category: '教材教辅',
    price: 39.8,
    originalPrice: 52,
    stock: 18,
    condition: '全新',
    tags: ['期末复习', '大一必备', '可自提'],
    coverColor: '#0f766e',
    description: '覆盖极限、导数、积分、级数等高频考点，适合期末冲刺与日常刷题。',
    service: '支持到店翻阅、预约留书 24 小时。'
  },
  {
    id: 'b002',
    title: '大学英语四级真题详解',
    author: '英语考试研究中心',
    category: '考试资料',
    price: 29.9,
    originalPrice: 45,
    stock: 25,
    condition: '全新',
    tags: ['四六级', '听力材料', '热卖'],
    coverColor: '#2563eb',
    description: '近年真题、解析与听力练习建议，适合备考四级。',
    service: '可搭配打印答题卡与错题本装订。'
  },
  {
    id: 'b003',
    title: 'Python 程序设计基础',
    author: '李明',
    category: '计算机',
    price: 48,
    originalPrice: 68,
    stock: 9,
    condition: '九成新',
    tags: ['二手优选', '编程入门', '课程指定'],
    coverColor: '#7c3aed',
    description: '包含基础语法、函数、文件处理与小项目案例，适合非计算机专业入门。',
    service: '二手书可现场验品后确认。'
  },
  {
    id: 'b004',
    title: '考研政治核心考案',
    author: '考研资料社',
    category: '考研专区',
    price: 59,
    originalPrice: 79,
    stock: 12,
    condition: '全新',
    tags: ['考研', '预订', '资料包'],
    coverColor: '#ea580c',
    description: '适合考研政治一轮复习，配套知识框架与背诵建议。',
    service: '可登记到货提醒与资料包拼单。'
  },
  {
    id: 'b005',
    title: '沟通的艺术',
    author: '罗纳德·B·阿德勒',
    category: '人文社科',
    price: 36,
    originalPrice: 58,
    stock: 6,
    condition: '八五成新',
    tags: ['二手书', '社团共读', '经典'],
    coverColor: '#be123c',
    description: '适合通识课、社团共读与个人表达能力提升。',
    service: '支持旧书寄售登记。'
  }
]

const categories = ['全部', '教材教辅', '考试资料', '计算机', '考研专区', '人文社科']

module.exports = {
  books,
  categories
}
