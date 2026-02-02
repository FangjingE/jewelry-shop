// pages/index/index.js
Page({
  data: {
    banners: [
      { image: '/images/banner1.jpg' },
      { image: '/images/banner2.jpg' },
      { image: '/images/banner3.jpg' }
    ],
    categories: [
      { id: 1, name: '手机', icon: '/images/category-phone.png' },
      { id: 2, name: '电脑', icon: '/images/category-computer.png' },
      { id: 3, name: '家电', icon: '/images/category-appliance.png' },
      { id: 4, name: '服装', icon: '/images/category-clothes.png' },
      { id: 5, name: '食品', icon: '/images/category-food.png' },
      { id: 6, name: '美妆', icon: '/images/category-beauty.png' },
      { id: 7, name: '运动', icon: '/images/category-sport.png' },
      { id: 8, name: '更多', icon: '/images/category-more.png' }
    ],
    products: [
      {
        id: 1,
        name: 'iPhone 15 Pro Max 256GB',
        price: 8999,
        originalPrice: 9999,
        image: '/images/product1.jpg',
        sales: 1234
      },
      {
        id: 2,
        name: 'MacBook Pro 14英寸',
        price: 14999,
        originalPrice: 16999,
        image: '/images/product2.jpg',
        sales: 567
      },
      {
        id: 3,
        name: 'AirPods Pro 2',
        price: 1899,
        image: '/images/product3.jpg',
        sales: 2345
      },
      {
        id: 4,
        name: 'iPad Air 64GB',
        price: 4399,
        originalPrice: 4799,
        image: '/images/product4.jpg',
        sales: 890
      }
    ]
  },

  onLoad() {
    // 加载商品数据
    this.loadProducts()
  },

  onSearchInput(e) {
    const keyword = e.detail.value
    // 搜索逻辑
    console.log('搜索关键词:', keyword)
  },

  goToCategory(e) {
    const categoryId = e.currentTarget.dataset.id
    wx.switchTab({
      url: '/pages/category/category?id=' + categoryId
    })
  },

  goToDetail(e) {
    const productId = e.currentTarget.dataset.id
    // 跳转到商品详情页
    console.log('查看商品详情:', productId)
  },

  addToCart(e) {
    const item = e.currentTarget.dataset.item
    const app = getApp()
    
    // 检查购物车中是否已有该商品
    const cartList = app.globalData.cartList || []
    const existItem = cartList.find(cartItem => cartItem.id === item.id)
    
    if (existItem) {
      existItem.quantity += 1
    } else {
      cartList.push({
        ...item,
        quantity: 1
      })
    }
    
    app.globalData.cartList = cartList
    
    wx.showToast({
      title: '已添加到购物车',
      icon: 'success',
      duration: 1500
    })
  },

  loadProducts() {
    // 模拟加载商品数据
    // 实际项目中应该调用API
    console.log('加载商品数据')
  }
})
