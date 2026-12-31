const WXAPI = require('apifm-wxapi')
Page({
  data: {
    loadFail: false,
    contentStyle: {
      p: 'margin: 0 0 24rpx;',
    },
  },
  onLoad: function (options) {
    // options.id = 34094
    this.data.id = options.id
    this.fetchDetail()
  },
  onShow: function () {

  },
  async fetchDetail() {
    const res = await WXAPI.cmsArticleDetailV3({ id: this.data.id })
    if (res.code == 0) {
      const info = res.data.info
      this.setData({
        cmsArticleDetail: info,
        date: (info.dateUpdate || info.dateAdd || '').split(' ')[0]
      })
      wx.setNavigationBarTitle({
        title: info.title,
      })
    } else {
      this.setData({
        loadFail: true
      })
    }
  },
  onShareAppMessage: function() {
    const uid = wx.getStorageSync('uid')
    return {
      title: wx.getStorageSync('mallName') + ' - ' + this.data.cmsArticleDetail.title,
      path: `/pages/help/detail?id=${this.data.id}&inviter_id=${ uid ? uid : ''}`,
      imageUrl: wx.getStorageSync('share_pic')
    }
  },
  onShareTimeline() {
    const uid = wx.getStorageSync('uid')   
    return {
      title: wx.getStorageSync('mallName') + ' - ' + this.data.cmsArticleDetail.title,
      query: `id=${this.data.id}&inviter_id=${ uid ? uid : ''}`,
      imageUrl: wx.getStorageSync('share_pic')
    }
  },
})