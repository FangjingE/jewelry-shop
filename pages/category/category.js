// pages/category/category.js
Page({
  data: {
    keyword: '',
    currentCategoryId: 1,
    categories: [
      { id: 1, name: '全部' },
      { id: 2, name: '手机' },
      { id: 3, name: '电脑' },
      { id: 4, name: '家电' },
      { id: 5, name: '服装' },
      { id: 6, name: '食品' },
      { id: 7, name: '美妆' },
      { id: 8, name: '运动' },
      { id: 9, name: '图书' },
      { id: 10, name: '玩具' }
    ],
    products: []
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        currentCategoryId: parseInt(options.id)
      })
    }
    this.loadProducts()
  },

  selectCategory(e) {
    const categoryId = e.currentTarget.dataset.id
    this.setData({
      currentCategoryId: categoryId
    })
    this.loadProducts()
  },

  onSearchInput(e) {
    this.setData({
      keyword: e.detail.value
    })
  },

  doSearch() {
    const keyword = this.data.keyword
    if (!keyword.trim()) {
      wx.showToast({
        title: '请输入搜索关键词',
        icon: 'none'
      })
      return
    }
    // 执行搜索
    this.loadProducts()
  },

  goToDetail(e) {
    const productId = e.currentTarget.dataset.id
    // 跳转到商品详情页
    console.log('查看商品详情:', productId)
  },

  loadProducts() {
    // 模拟加载商品数据
    // 实际项目中应该调用API，根据分类ID和关键词筛选
    const mockProducts = [
      {
        id: 1,
        name: 'iPhone 15 Pro Max',
        price: 8999,
        image: '/images/product1.jpg'
      },
      {
        id: 2,
        name: 'MacBook Pro',
        price: 14999,
        image: '/images/product2.jpg'
      },
      {
        id: 3,
        name: 'AirPods Pro',
        price: 1899,
        image: '/images/product3.jpg'
      },
      {
        id: 4,
        name: 'iPad Air',
        price: 4399,
        image: '/images/product4.jpg'
      },
      {
        id: 5,
        name: 'Apple Watch',
        price: 2999,
        image: '/images/product5.jpg'
      },
      {
        id: 6,
        name: 'Magic Mouse',
        price: 599,
        image: '/images/product6.jpg'
      }
    ]

    // 根据关键词过滤
    let filteredProducts = mockProducts
    if (this.data.keyword) {
      filteredProducts = mockProducts.filter(item => 
        item.name.includes(this.data.keyword)
      )
    }

    this.setData({
      products: filteredProducts
    })
  }
})
