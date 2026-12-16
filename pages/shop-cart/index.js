const WXAPI = require('apifm-wxapi')
const TOOLS = require('../../utils/tools.js')

Page({
  data: {
    logged: true, // 是否已登录
    loaded: false, // 购物车数据是否已加载过一次
    editing: false, // 管理（批量删除）模式
    sections: [], // 页面展示用：自营商品 / 供应商商品两个分区
    hasMixed: false, // 购物车内同时存在自营商品和供应商商品
    checkoutType: '', // 当前选中商品的类型：normal / vop / 空
    totalNumber: 0, // 购物车内商品总件数
    selectedNumber: 0, // 已选商品件数
    price: 0, // 已选商品合计金额
    score: 0, // 已选商品合计积分
    goodsRecommend: [], // 空购物车时展示的首页推荐商品
  },

  onLoad() {
    this.itemMap = {} // key => 购物车商品
    this.goodsInfoCache = {} // goodsId => { supplyType, yyId }
    this.loadRecommend()
  },

  onShow() {
    this.shippingCarInfo()
  },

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

  async shippingCarInfo() {
    const token = wx.getStorageSync('token')
    if (!token) {
      this.itemMap = {}
      this.setData({
        logged: false,
        loaded: true,
        sections: [],
        hasMixed: false,
        checkoutType: '',
        totalNumber: 0,
        selectedNumber: 0,
        price: 0,
        score: 0
      })
      return
    }
    const res = await WXAPI.shippingCarInfo(token)
    if (res.code != 0 || !res.data || !res.data.items || res.data.items.length == 0) {
      this.itemMap = {}
      this.setData({
        logged: true,
        loaded: true,
        editing: false,
        sections: [],
        hasMixed: false,
        checkoutType: '',
        totalNumber: 0,
        selectedNumber: 0,
        price: 0,
        score: 0
      })
      TOOLS.showTabBarBadge()
      return
    }
    const data = res.data
    const items = data.items
    items.forEach(ele => {
      ele.disabled = !ele.stores || ele.status == 1
      if (ele.disabled) {
        ele.selected = false
      }
    })
    await this.classifyItems(items)

    // 一次只能结算一类商品：若服务端数据里两类商品同时被选中，保留自营商品，取消供应商商品的选中
    const hasSelNormal = items.some(ele => ele.selected && !ele.isVop)
    const hasSelVop = items.some(ele => ele.selected && ele.isVop)
    if (hasSelNormal && hasSelVop) {
      await this.setSelected(items.filter(ele => ele.selected && ele.isVop), false)
      this.shippingCarInfo()
      return
    }

    this.itemMap = {}
    items.forEach(ele => {
      this.itemMap[ele.key] = ele
    })
    const selectedItems = items.filter(ele => ele.selected && !ele.disabled)
    let selectedNumber = 0
    selectedItems.forEach(ele => {
      selectedNumber += ele.number
    })
    const sections = this.buildSections(items, data.shopList || [])
    this.setData({
      logged: true,
      loaded: true,
      sections,
      hasMixed: sections.length > 1,
      checkoutType: selectedNumber > 0 ? (selectedItems[0].isVop ? 'vop' : 'normal') : '',
      totalNumber: items.reduce((sum, ele) => sum + ele.number, 0),
      selectedNumber,
      price: selectedNumber > 0 ? data.price : 0,
      score: selectedNumber > 0 ? data.score : 0
    })
    TOOLS.showTabBarBadge()
  },

  // 标记每个商品是否为供应商商品。购物车接口没返回 supplyType 时，用商品详情补齐（带缓存）
  async classifyItems(items) {
    const token = wx.getStorageSync('token')
    const needQuery = []
    items.forEach(ele => {
      if (ele.supplyType) {
        this.goodsInfoCache[ele.goodsId] = {
          supplyType: ele.supplyType,
          yyId: ele.yyId
        }
      } else if (!this.goodsInfoCache[ele.goodsId] && !needQuery.includes(ele.goodsId)) {
        needQuery.push(ele.goodsId)
      }
    })
    await Promise.all(needQuery.map(async goodsId => {
      const res = await WXAPI.goodsDetailV2({
        id: goodsId,
        token
      })
      if (res.code == 0 && res.data && res.data.basicInfo) {
        this.goodsInfoCache[goodsId] = {
          supplyType: res.data.basicInfo.supplyType,
          yyId: res.data.basicInfo.yyId
        }
      } else {
        this.goodsInfoCache[goodsId] = {}
      }
    }))
    items.forEach(ele => {
      const info = this.goodsInfoCache[ele.goodsId] || {}
      ele.isVop = (ele.supplyType || info.supplyType) == 'vop_jd'
      ele.yyId = ele.yyId || info.yyId
    })
  },

  buildSections(items, shopList) {
    const shopNames = {}
    shopList.forEach(s => {
      shopNames[s.id] = s.name
    })
    const make = (type, title, desc, list) => {
      if (list.length == 0) {
        return null
      }
      const groupMap = {}
      const groups = []
      list.forEach(ele => {
        const gid = type == 'vop' ? 0 : ele.shopId
        if (!groupMap[gid]) {
          groupMap[gid] = {
            shopId: gid,
            shopName: type == 'vop' ? '' : (shopNames[gid] || ''),
            items: []
          }
          groups.push(groupMap[gid])
        }
        groupMap[gid].items.push(ele)
      })
      const selectable = list.filter(ele => !ele.disabled)
      const selectedCount = selectable.filter(ele => ele.selected).length
      return {
        type,
        title,
        desc,
        groups,
        count: list.length,
        selectedCount,
        allSelected: selectable.length > 0 && selectedCount == selectable.length,
        noSelectable: selectable.length == 0
      }
    }
    const normal = make('normal', '自营商品', '', items.filter(ele => !ele.isVop))
    const vop = make('vop', '供应商商品', '', items.filter(ele => ele.isVop))
    const sections = []
    if (normal) sections.push(normal)
    if (vop) sections.push(vop)
    // 一类商品已被选中时，另一类商品标记为"暂不可同时结算"
    sections.forEach(sec => {
      const other = sections.find(s => s.type != sec.type)
      sec.locked = !!(other && other.selectedCount > 0 && sec.selectedCount == 0)
    })
    return sections
  },

  async setSelected(list, selected) {
    const token = wx.getStorageSync('token')
    await Promise.all(list.map(ele => WXAPI.shippingCartSelected(token, ele.key, selected)))
  },

  // 取消另一类商品的选中状态，保证一次只结算一类
  async clearOtherType(isVop) {
    const others = Object.values(this.itemMap).filter(ele => ele.selected && !!ele.isVop != !!isVop)
    if (others.length == 0) {
      return
    }
    await this.setSelected(others, false)
    wx.showToast({
      title: isVop ? '已切换为供应商商品结算' : '已切换为自营商品结算',
      icon: 'none'
    })
  },

  async toggleItem(e) {
    const item = this.itemMap[e.currentTarget.dataset.key]
    if (!item) {
      return
    }
    if (item.disabled) {
      wx.showToast({
        title: '该商品暂时无法购买',
        icon: 'none'
      })
      return
    }
    const target = !item.selected
    if (target) {
      await this.clearOtherType(item.isVop)
    }
    await this.setSelected([item], target)
    this.shippingCarInfo()
  },

  async toggleSection(e) {
    const isVop = e.currentTarget.dataset.type == 'vop'
    const list = Object.values(this.itemMap).filter(ele => !!ele.isVop == isVop && !ele.disabled)
    if (list.length == 0) {
      return
    }
    if (list.every(ele => ele.selected)) {
      await this.setSelected(list, false)
    } else {
      await this.clearOtherType(isVop)
      await this.setSelected(list.filter(ele => !ele.selected), true)
    }
    this.shippingCarInfo()
  },

  toggleEdit() {
    this.setData({
      editing: !this.data.editing
    })
  },

  delItem(e) {
    const key = e.currentTarget.dataset.key
    wx.showModal({
      content: '确定要删除该商品吗？',
      success: res => {
        if (res.confirm) {
          this.delItemDone(key)
        }
      }
    })
  },

  delSelected() {
    const keys = Object.values(this.itemMap).filter(ele => ele.selected).map(ele => ele.key)
    if (keys.length == 0) {
      wx.showToast({
        title: '请选择要删除的商品',
        icon: 'none'
      })
      return
    }
    wx.showModal({
      content: `确定要删除选中的 ${keys.length} 种商品吗？`,
      success: res => {
        if (res.confirm) {
          this.delItemDone(keys.join())
        }
      }
    })
  },

  async delItemDone(key) {
    const token = wx.getStorageSync('token')
    const res = await WXAPI.shippingCarInfoRemoveItem(token, key)
    if (res.code != 0 && res.code != 700) {
      wx.showToast({
        title: res.msg,
        icon: 'none'
      })
    } else {
      this.shippingCarInfo()
    }
  },

  async modifyNumber(item, number) {
    const token = wx.getStorageSync('token')
    const res = await WXAPI.shippingCarInfoModifyNumber(token, item.key, number)
    if (res.code != 0) {
      wx.showToast({
        title: res.msg,
        icon: 'none'
      })
    }
    this.shippingCarInfo()
  },

  jiaBtnTap(e) {
    const item = this.itemMap[e.currentTarget.dataset.key]
    if (!item) {
      return
    }
    if (item.stores && item.number >= item.stores) {
      wx.showToast({
        title: '已达库存上限',
        icon: 'none'
      })
      return
    }
    this.modifyNumber(item, item.number + 1)
  },

  jianBtnTap(e) {
    const item = this.itemMap[e.currentTarget.dataset.key]
    if (!item) {
      return
    }
    if (item.number <= 1) {
      this.delItem(e)
      return
    }
    this.modifyNumber(item, item.number - 1)
  },

  changeCarNumber(e) {
    const item = this.itemMap[e.currentTarget.dataset.key]
    const num = parseInt(e.detail.value, 10)
    // 输入为空或非正整数时不提交，刷新恢复原值
    if (!item || !e.detail.value || isNaN(num) || num <= 0) {
      this.shippingCarInfo()
      return
    }
    if (num == item.number) {
      return
    }
    this.modifyNumber(item, item.stores && num > item.stores ? item.stores : num)
  },

  toPay() {
    if (this.data.selectedNumber <= 0) {
      wx.showToast({
        title: '请选择要结算的商品',
        icon: 'none'
      })
      return
    }
    // 选中的商品只可能是同一类，供应商商品需要快递配送并带上地址
    const isVop = Object.values(this.itemMap).some(ele => ele.selected && ele.isVop)
    wx.navigateTo({
      url: '/pages/to-pay-order/index' + (isVop ? '?vop=1' : '')
    })
  },

  goDetail(e) {
    const item = this.itemMap[e.currentTarget.dataset.key]
    if (!item) {
      return
    }
    if (item.isVop && item.yyId) {
      wx.navigateTo({
        url: `/pages/goods-details/vop?id=${item.yyId}&goodsId=${item.goodsId}`
      })
    } else {
      wx.navigateTo({
        url: '/pages/goods-details/index?id=' + item.goodsId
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

  toIndexPage() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  toLogin() {
    wx.navigateTo({
      url: '/pages/login/index'
    })
  },

  moreRecommend() {
    wx.navigateTo({
      url: '/pages/goods/list?recommendStatus=1'
    })
  }
})
