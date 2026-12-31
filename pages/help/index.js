const WXAPI = require('apifm-wxapi')
Page({
  data: {
    activeIndex: 0,
    scrolltop: 0,
    loading: true,
  },
  onLoad: function (options) {
    this.category()
  },
  onShow: function () {

  },
  async category() {
    const res = await WXAPI.cmsCategories()
    if (res.code == 0) {
      const category = res.data.filter(ele => {
        return ele.type == 'qa'
      })
      this.setData({
        category: category
      })
      if (category && category.length > 0) {
        this.articles(category[0].id)
        return
      }
    }
    this.setData({
      loading: false
    })
  },
  async articles(categoryId) {
    this.categoryId = categoryId
    wx.showLoading({
      title: '',
    })
    const res = await WXAPI.cmsArticlesV3({
      categoryId
    })
    // 快速切换分类时，丢弃过期的返回结果
    if (this.categoryId !== categoryId) return
    wx.hideLoading()
    if (res.code == 0) {
      this.setData({
        cmsArticles: res.data.result,
        loading: false
      })
    } else {
      this.setData({
        cmsArticles: null,
        loading: false
      })
    }
  },
  categoryChange(e) {
    const index = e.currentTarget.dataset.index
    if (index === this.data.activeIndex) return
    const category = this.data.category[index]
    this.setData({
      activeIndex: index,
      cmsArticles: [],
      loading: true,
      // 在 0 和 0.1 之间切换，确保 scroll-view 回到顶部
      scrolltop: this.data.scrolltop ? 0 : 0.1
    })
    this.articles(category.id)
  },
  onShareAppMessage: function() {
    const uid = wx.getStorageSync('uid')
    return {
      title: wx.getStorageSync('mallName') + ' - 帮助中心',
      path: `/pages/help/index?inviter_id=${ uid ? uid : ''}`,
      imageUrl: wx.getStorageSync('share_pic')
    }
  },
  onShareTimeline() {
    const uid = wx.getStorageSync('uid')   
    return {
      title: wx.getStorageSync('mallName') + ' - 帮助中心',
      query: `inviter_id=${ uid ? uid : ''}`,
      imageUrl: wx.getStorageSync('share_pic')
    }
  },
})