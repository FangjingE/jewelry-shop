// pages/order/list/list.js
Page({
  data: {
    currentStatus: '',
    orderList: []
  },

  onLoad(options) {
    if (options.status) {
      this.setData({
        currentStatus: options.status
      })
    }
    this.loadOrders()
  },

  switchTab(e) {
    const status = e.currentTarget.dataset.status
    this.setData({
      currentStatus: status
    })
    this.loadOrders()
  },

  loadOrders() {
    // 模拟订单数据
    // 实际项目中应该调用API
    const mockOrders = [
      {
        id: 1,
        orderNo: '202602020001',
        status: '1',
        statusText: '待付款',
        totalPrice: 8999.00,
        totalQuantity: 1,
        products: [
          {
            id: 1,
            name: 'iPhone 15 Pro Max 256GB',
            price: 8999,
            quantity: 1,
            image: '/images/product1.jpg',
            specs: ['深空黑色', '256GB']
          }
        ]
      },
      {
        id: 2,
        orderNo: '202602010002',
        status: '2',
        statusText: '待发货',
        totalPrice: 14999.00,
        totalQuantity: 1,
        products: [
          {
            id: 2,
            name: 'MacBook Pro 14英寸',
            price: 14999,
            quantity: 1,
            image: '/images/product2.jpg',
            specs: ['深空灰色', '16GB+512GB']
          }
        ]
      },
      {
        id: 3,
        orderNo: '202601310003',
        status: '3',
        statusText: '待收货',
        totalPrice: 1899.00,
        totalQuantity: 1,
        products: [
          {
            id: 3,
            name: 'AirPods Pro 2',
            price: 1899,
            quantity: 1,
            image: '/images/product3.jpg',
            specs: []
          }
        ]
      }
    ]

    // 根据状态筛选
    let filteredOrders = mockOrders
    if (this.data.currentStatus) {
      filteredOrders = mockOrders.filter(order => order.status === this.data.currentStatus)
    }

    this.setData({
      orderList: filteredOrders
    })
  },

  goToDetail(e) {
    const orderId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/order/detail/detail?id=${orderId}`
    })
  },

  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          })
          this.loadOrders()
        }
      }
    })
  },

  payOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showToast({
      title: '跳转到支付页面',
      icon: 'none'
    })
    // wx.navigateTo({
    //   url: `/pages/pay/pay?orderId=${orderId}`
    // })
  },

  confirmReceive(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '确认收货成功',
            icon: 'success'
          })
          this.loadOrders()
        }
      }
    })
  },

  viewLogistics(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showToast({
      title: '查看物流功能待开发',
      icon: 'none'
    })
  },

  reviewOrder(e) {
    const orderId = e.currentTarget.dataset.id
    wx.showToast({
      title: '评价功能待开发',
      icon: 'none'
    })
  },

  stopPropagation() {
    // 阻止事件冒泡
  }
})
