// pages/address/address.js
Page({
  data: {
    addressList: []
  },

  onLoad() {
    this.loadAddresses()
  },

  loadAddresses() {
    // 模拟收货地址数据
    // 实际项目中应该调用API
    const mockAddresses = [
      {
        id: 1,
        name: '张三',
        phone: '138****8888',
        province: '北京市',
        city: '北京市',
        district: '朝阳区',
        detail: 'xxx街道xxx号',
        isDefault: true
      },
      {
        id: 2,
        name: '李四',
        phone: '139****9999',
        province: '上海市',
        city: '上海市',
        district: '浦东新区',
        detail: 'xxx路xxx号',
        isDefault: false
      }
    ]

    this.setData({
      addressList: mockAddresses
    })
  },

  selectAddress(e) {
    const addressId = e.currentTarget.dataset.id
    // 选择地址逻辑
    wx.showToast({
      title: '选择地址功能待开发',
      icon: 'none'
    })
  },

  addAddress() {
    wx.showToast({
      title: '添加地址功能待开发',
      icon: 'none'
    })
    // wx.navigateTo({
    //   url: '/pages/address/edit/edit'
    // })
  },

  editAddress(e) {
    const addressId = e.currentTarget.dataset.id
    wx.showToast({
      title: '编辑地址功能待开发',
      icon: 'none'
    })
    // wx.navigateTo({
    //   url: `/pages/address/edit/edit?id=${addressId}`
    // })
  },

  deleteAddress(e) {
    const addressId = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个收货地址吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
          this.loadAddresses()
        }
      }
    })
  }
})
