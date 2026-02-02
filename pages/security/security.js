// pages/security/security.js
Page({
  data: {
    phoneNumber: '',
    isWechatBound: false
  },

  onLoad() {
    this.loadSecurityInfo()
  },

  loadSecurityInfo() {
    // 模拟加载安全信息
    // 实际项目中应该调用API
    this.setData({
      phoneNumber: '138****8888',
      isWechatBound: true
    })
  },

  changePhone() {
    wx.showToast({
      title: '修改手机号功能待开发',
      icon: 'none'
    })
  },

  changePassword() {
    wx.showToast({
      title: '修改密码功能待开发',
      icon: 'none'
    })
  },

  bindWechat() {
    wx.showToast({
      title: '微信绑定功能待开发',
      icon: 'none'
    })
  }
})
