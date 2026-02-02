// pages/personal/personal.js
Page({
  data: {
    userInfo: {},
    genders: ['男', '女', '保密'],
    genderIndex: 2,
    birthday: ''
  },

  onLoad() {
    this.loadUserInfo()
  },

  loadUserInfo() {
    const app = getApp()
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo') || {}
    
    this.setData({
      userInfo: userInfo,
      birthday: userInfo.birthday || ''
    })
  },

  changeAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        const userInfo = this.data.userInfo
        userInfo.avatarUrl = tempFilePath
        this.setData({
          userInfo: userInfo
        })
      }
    })
  },

  onNickNameInput(e) {
    const userInfo = this.data.userInfo
    userInfo.nickName = e.detail.value
    this.setData({
      userInfo: userInfo
    })
  },

  onGenderChange(e) {
    this.setData({
      genderIndex: parseInt(e.detail.value)
    })
  },

  onBirthdayChange(e) {
    this.setData({
      birthday: e.detail.value
    })
  },

  saveInfo() {
    const userInfo = this.data.userInfo
    userInfo.birthday = this.data.birthday
    userInfo.gender = this.data.genders[this.data.genderIndex]
    
    const app = getApp()
    app.globalData.userInfo = userInfo
    wx.setStorageSync('userInfo', userInfo)
    
    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })
    
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  }
})
