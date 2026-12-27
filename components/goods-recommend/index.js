const WXAPI = require('apifm-wxapi')

Component({
  data: {
    goodsRecommend: [],
  },
  lifetimes: {
    attached() {
      this.loadRecommend()
    }
  },
  methods: {
    // 与首页「爆品推荐」使用同一个接口
    async loadRecommend() {
      const res = await WXAPI.goodsv2({
        recommendStatus: 1
      })
      if (res.code == 0) {
        this.setData({
          goodsRecommend: res.data.result || []
        })
      }
    },

    // 点击推荐商品，跳转逻辑与首页一致
    toRecommendDetail(e) {
      const id = e.currentTarget.dataset.id
      const supplytype = e.currentTarget.dataset.supplytype
      const yyId = e.currentTarget.dataset.yyid
      let url = `/pages/goods-details/index?id=${id}`
      if (supplytype == 'cps_jd') {
        url = `/packageCps/pages/goods-details/cps-jd?id=${id}`
      } else if (supplytype == 'vop_jd') {
        url = `/pages/goods-details/vop?id=${yyId}&goodsId=${id}`
      } else if (supplytype == 'cps_pdd') {
        url = `/packageCps/pages/goods-details/cps-pdd?id=${id}`
      } else if (supplytype == 'cps_taobao') {
        url = `/packageCps/pages/goods-details/cps-taobao?id=${id}`
      }
      wx.navigateTo({
        url
      })
    },

    moreRecommend() {
      wx.navigateTo({
        url: '/pages/goods/list?recommendStatus=1'
      })
    }
  }
})
