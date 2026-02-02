// pages/cart/cart.js
Page({
  data: {
    cartList: [],
    selectAll: false
  },

  onLoad() {
    this.loadCart()
  },

  onShow() {
    // 每次显示页面时刷新购物车数据
    this.loadCart()
  },

  loadCart() {
    const app = getApp()
    const cartList = app.globalData.cartList || []
    
    // 为每个商品添加selected属性
    cartList.forEach(item => {
      if (item.selected === undefined) {
        item.selected = true
      }
    })
    
    this.setData({
      cartList: cartList,
      selectAll: cartList.length > 0 && cartList.every(item => item.selected)
    })
    this.calculateTotal()
  },

  toggleSelect(e) {
    const index = e.currentTarget.dataset.index
    const cartList = this.data.cartList
    cartList[index].selected = !cartList[index].selected
    
    this.setData({
      cartList: cartList,
      selectAll: cartList.every(item => item.selected)
    })
    this.calculateTotal()
    this.saveCart()
  },

  toggleSelectAll() {
    const selectAll = !this.data.selectAll
    const cartList = this.data.cartList
    
    cartList.forEach(item => {
      item.selected = selectAll
    })
    
    this.setData({
      cartList: cartList,
      selectAll: selectAll
    })
    this.calculateTotal()
    this.saveCart()
  },

  increaseQuantity(e) {
    const index = e.currentTarget.dataset.index
    const cartList = this.data.cartList
    cartList[index].quantity += 1
    
    this.setData({
      cartList: cartList
    })
    this.calculateTotal()
    this.saveCart()
  },

  decreaseQuantity(e) {
    const index = e.currentTarget.dataset.index
    const cartList = this.data.cartList
    
    if (cartList[index].quantity > 1) {
      cartList[index].quantity -= 1
      this.setData({
        cartList: cartList
      })
      this.calculateTotal()
      this.saveCart()
    } else {
      wx.showModal({
        title: '提示',
        content: '确定要删除该商品吗？',
        success: (res) => {
          if (res.confirm) {
            this.deleteItem(e)
          }
        }
      })
    }
  },

  deleteItem(e) {
    const index = e.currentTarget.dataset.index
    const cartList = this.data.cartList
    
    cartList.splice(index, 1)
    
    this.setData({
      cartList: cartList,
      selectAll: cartList.length > 0 && cartList.every(item => item.selected)
    })
    this.calculateTotal()
    this.saveCart()
    
    wx.showToast({
      title: '已删除',
      icon: 'success'
    })
  },

  calculateTotal() {
    const cartList = this.data.cartList
    let totalPrice = 0
    let selectedCount = 0
    
    cartList.forEach(item => {
      if (item.selected) {
        totalPrice += item.price * item.quantity
        selectedCount += item.quantity
      }
    })
    
    this.setData({
      totalPrice: totalPrice.toFixed(2),
      selectedCount: selectedCount
    })
  },

  saveCart() {
    const app = getApp()
    app.globalData.cartList = this.data.cartList
  },

  checkout() {
    const selectedItems = this.data.cartList.filter(item => item.selected)
    
    if (selectedItems.length === 0) {
      wx.showToast({
        title: '请选择要结算的商品',
        icon: 'none'
      })
      return
    }
    
    // 跳转到订单确认页或结算页
    wx.showToast({
      title: '跳转到结算页面',
      icon: 'none'
    })
    // wx.navigateTo({
    //   url: '/pages/checkout/checkout'
    // })
  },

  goShopping() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
