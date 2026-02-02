// pages/profile/profile.js
Page({
  data: {
    userInfo: {},
    orderCount: {
      pending: 0,
      shipping: 0,
      receiving: 0,
      review: 0,
      refund: 0
    }
  },

  onLoad() {
    this.loadUserInfo()
    this.loadOrderCount()
  },

  onShow() {
    // 每次显示时刷新订单数量
    this.loadOrderCount()
  },

  loadUserInfo() {
    // 从本地存储或全局数据获取用户信息
    const app = getApp()
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo') || {}
    
    this.setData({
      userInfo: userInfo
    })

    // 如果没有用户信息，尝试获取
    if (!userInfo.nickName) {
      this.getUserProfile()
    }
  },

  getUserProfile() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = res.userInfo
        const app = getApp()
        app.globalData.userInfo = userInfo
        wx.setStorageSync('userInfo', userInfo)
        
        this.setData({
          userInfo: userInfo
        })
      },
      fail: () => {
        console.log('用户拒绝授权')
      }
    })
  },

  changeAvatar() {
    // 更换头像功能
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        // 这里应该上传到服务器
        // 暂时只更新本地显示
        const userInfo = this.data.userInfo
        userInfo.avatarUrl = tempFilePath
        this.setData({
          userInfo: userInfo
        })
        wx.setStorageSync('userInfo', userInfo)
      }
    })
  },

  goToSettings() {
    // 跳转到设置页面
    wx.showToast({
      title: '设置功能待开发',
      icon: 'none'
    })
  },

  goToOrderList(e) {
    const status = e.currentTarget.dataset.status
    wx.navigateTo({
      url: `/pages/order/list/list?status=${status || ''}`
    })
  },

  goToCoupon() {
    wx.navigateTo({
      url: '/pages/coupon/coupon'
    })
  },

  goToAddress() {
    wx.navigateTo({
      url: '/pages/address/address'
    })
  },

  goToPersonal() {
    wx.navigateTo({
      url: '/pages/personal/personal'
    })
  },

  goToSecurity() {
    wx.navigateTo({
      url: '/pages/security/security'
    })
  },

  loadOrderCount() {
    // 模拟加载订单数量
    // 实际项目中应该调用API
    // 这里使用模拟数据
    this.setData({
      orderCount: {
        pending: 2,
        shipping: 1,
        receiving: 3,
        review: 1,
        refund: 0
      }
    })
  }
})
