// pages/order/detail/detail.js
Page({
  data: {
    orderId: '',
    orderInfo: {}
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        orderId: options.id
      })
      this.loadOrderDetail()
    }
  },

  loadOrderDetail() {
    // 模拟订单详情数据
    // 实际项目中应该调用API
    const mockOrder = {
      id: 1,
      orderNo: '202602020001',
      status: '1',
      statusText: '待付款',
      statusDesc: '请在24小时内完成支付',
      createTime: '2026-02-02 10:30:00',
      payMethod: '微信支付',
      totalPrice: 8999.00,
      shippingFee: 0.00,
      finalPrice: 8999.00,
      address: {
        name: '张三',
        phone: '138****8888',
        address: '北京市朝阳区xxx街道xxx号'
      },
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
    }

    this.setData({
      orderInfo: mockOrder
    })
  },

  cancelOrder() {
    wx.showModal({
      title: '确认取消',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          })
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        }
      }
    })
  },

  payOrder() {
    wx.showToast({
      title: '跳转到支付页面',
      icon: 'none'
    })
  },

  confirmReceive() {
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '确认收货成功',
            icon: 'success'
          })
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        }
      }
    })
  }
})
