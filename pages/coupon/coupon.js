// pages/coupon/coupon.js
Page({
  data: {
    currentTab: 'available',
    couponList: []
  },

  onLoad() {
    this.loadCoupons()
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      currentTab: tab
    })
    this.loadCoupons()
  },

  loadCoupons() {
    // 模拟优惠券数据
    // 实际项目中应该调用API
    const mockCoupons = {
      available: [
        {
          id: 1,
          name: '新用户专享',
          amount: 50,
          description: '新用户专享优惠券',
          minAmount: 200,
          expireTime: '2026-03-01'
        },
        {
          id: 2,
          name: '满减优惠',
          amount: 20,
          description: '满200减20',
          minAmount: 200,
          expireTime: '2026-02-28'
        }
      ],
      used: [
        {
          id: 3,
          name: '已使用优惠券',
          amount: 30,
          description: '已使用',
          minAmount: 100,
          expireTime: '2026-01-31'
        }
      ],
      expired: [
        {
          id: 4,
          name: '已过期优惠券',
          amount: 10,
          description: '已过期',
          minAmount: 50,
          expireTime: '2026-01-01'
        }
      ]
    }

    this.setData({
      couponList: mockCoupons[this.data.currentTab] || []
    })
  }
})
