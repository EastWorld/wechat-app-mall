const CONFIG = require('../../config.js')
const WXAPI = require('apifm-wxapi')
const AUTH = require('../../utils/auth')

Date.prototype.format = function(format) {
  var date = {
         "M+": this.getMonth() + 1,
         "d+": this.getDate(),
         "h+": this.getHours(),
         "m+": this.getMinutes(),
         "s+": this.getSeconds(),
         "q+": Math.floor((this.getMonth() + 3) / 3),
         "S+": this.getMilliseconds()
  };
  if (/(y+)/i.test(format)) {
         format = format.replace(RegExp.$1, (this.getFullYear() + '').substr(4 - RegExp.$1.length));
  }
  for (var k in date) {
         if (new RegExp("(" + k + ")").test(format)) {
                format = format.replace(RegExp.$1, RegExp.$1.length == 1
                       ? date[k] : ("00" + date[k]).substr(("" + date[k]).length));
         }
  }
  return format;
}

Page({
  data: {
    totalScoreToPay: 0,
    goodsList: [],
    isNeedLogistics: 0, // 是否需要物流信息
    yunPrice: 0,
    amountLogistics2: 0,
    allGoodsAndYunPrice: 0,
    goodsJsonStr: "",
    orderType: "", //订单类型，购物车下单或立即支付下单，默认是购物车， buyNow 说明是立即购买 
    pingtuanOpenId: undefined, //拼团的话记录团号

    hasNoCoupons: true,
    coupons: [],
    couponAmount: 0, //优惠券金额
    curCoupon: null, // 当前选择使用的优惠券（单选模式）
    selectedCoupons: [], // 当前选择使用的优惠券（多选模式）
    curCouponShowText: '请选择使用优惠券', // 当前选择使用的优惠券
    couponUseMultiple: CONFIG.couponUseMultiple || false, // 是否允许使用多张优惠券
    peisongType: 'kd', // 配送方式 kd,zq 分别表示快递/到店自取
    remark: '',
    shopIndex: -1,
    pageIsEnd: false,


    bindMobileStatus: 0, // 0 未判断 1 已绑定手机号码 2 未绑定手机号码
    userScore: 0, // 用户可用积分
    deductionScore: '-1', // 本次交易抵扣的积分数， -1 为不抵扣，0 为自动抵扣，其他金额为抵扣多少积分
    shopCarType: 0, //0自营购物车，1云货架购物车
    dyopen: 0, // 是否开启订阅
    dyunit: 0, // 按天
    dyduration: 1, // 订阅间隔
    dytimes: 1, // 订阅次数
    dateStart: undefined, // 订阅首次扣费时间
    minDate: new Date().getTime(),
    maxDate: new Date(2030, 10, 1).getTime(),
    currentDate: new Date().getTime(),
    formatter: (type, value) => {
      if (type === 'year') {
        return `${value}年`;
      } 
      if (type === 'month') {
        return `${value}月`;
      }
      if (type === 'day') {
        return `${value}日`;
      }
      if (type === 'hour') {
        return `${value}点`;
      }
      if (type === 'minute') {
        return `${value}分`;
      }
      return value;
    },
    cardId: '0', // 使用的次卡ID
    
    // 优惠券选择弹窗相关
    couponPickerShow: false,
    couponPickerShopShow: false,
    currentShopIndex: -1,
    currentShopCoupons: [],
    currentShopSelectedCoupon: null,
    
    // 口令兑换相关
    exchangeCouponShow: false,
    exchangeNumber: '',
    exchangePwd: '',

    // 配送规则：optional 可选；express 强制快递；pickup 强制自提；virtual 虚拟商品；conflict 配送方式冲突
    deliveryMode: 'optional',
    isVirtualOrder: false,
    hasDeliveryConflict: false
  },
  resolveDeliveryRule(goodsList) {
    const list = Array.isArray(goodsList) ? goodsList : []
    const isVirtualOrder = list.length > 0 && list.every(item => Number(item.type) === 1)
    const hasExpressOnly = list.some(item => Number(item.deliveryType) === 1)
    const hasPickupOnly = list.some(item => Number(item.deliveryType) === 2)

    let deliveryMode = 'optional'
    let peisongType = this.data.peisongType
    let hasDeliveryConflict = false

    if (isVirtualOrder) {
      deliveryMode = 'virtual'
      peisongType = 'kd'
    } else if (hasExpressOnly && hasPickupOnly) {
      deliveryMode = 'conflict'
      peisongType = 'kd'
      hasDeliveryConflict = true
    } else if (hasExpressOnly) {
      deliveryMode = 'express'
      peisongType = 'kd'
    } else if (hasPickupOnly) {
      deliveryMode = 'pickup'
      peisongType = 'zq'
    }

    return {
      deliveryMode,
      isVirtualOrder,
      hasDeliveryConflict,
      peisongType
    }
  },
  onShow() {
    if (this.data.pageIsEnd) {
      return
    }
    this.doneShow()
  },
  async doneShow() {
    let goodsList = []
    let shopList = []
    const token = wx.getStorageSync('token')
    //立即购买下单
    if ("buyNow" == this.data.orderType) {
      var buyNowInfoMem = wx.getStorageSync('buyNowInfo');
      if (buyNowInfoMem && buyNowInfoMem.shopList) {
        this.data.kjId = buyNowInfoMem.kjId;
        goodsList = buyNowInfoMem.shopList
      }
    } else {
      //购物车下单
      // 供应商商品与自营商品共用同一个购物车，购物车页保证一次只会选中其中一类
      const res = await WXAPI.shippingCarInfo(token)
      shopList = res.data.shopList
      if (res.code == 0) {
        goodsList = res.data.items.filter(ele => {
          return ele.selected
        })
        const shopIds = []
        goodsList.forEach(ele => {
          shopIds.push(ele.shopId)
        })
        if (this.data.isVop) {
          // 购物车商品没带供应商商品编号（yyId）时，用商品详情补齐
          await Promise.all(goodsList.filter(ele => !ele.yyId).map(async ele => {
            const detail = await WXAPI.goodsDetailV2({
              id: ele.goodsId,
              token
            })
            if (detail.code == 0 && detail.data && detail.data.basicInfo) {
              ele.yyId = detail.data.basicInfo.yyId
            }
          }))
        }
        shopList = shopList.filter(ele => {
          return shopIds.includes(ele.id)
        })
      }
    }
    shopList.forEach(ele => {
      ele.hasNoCoupons = true
    })
    const extRequired = []; // 必填项
    if (this.data.create_order_ext) {
      const _create_order_ext = JSON.parse(this.data.create_order_ext)
      goodsList.forEach(g => {
        Object.keys(_create_order_ext).forEach(k => {
          if (k.split(',').includes(g.goodsId + '')) {
            console.log(1212, _create_order_ext[k]);
            _create_order_ext[k].split(',').forEach(v => {
              if (!extRequired.includes(v)) {
                extRequired.push(v)
              }
            })
          }
        })
      })
    }
    const deliveryRule = this.resolveDeliveryRule(goodsList)
    this.setData({
      shopList,
      goodsList,
      extRequired,
      ...deliveryRule
    });
    if (deliveryRule.hasDeliveryConflict) {
      wx.showToast({
        title: '仅快递商品和仅自提商品不能一起下单，请拆分订单',
        icon: 'none',
        duration: 3000
      })
    }
    if (deliveryRule.deliveryMode == 'pickup') {
      this.fetchShops()
    }
    this.initShippingAddress()
    this.userAmount()
  },

  onLoad(e) {
    const nowDate = new Date();
    let _data = {
      isNeedLogistics: 1,
      dateStart: nowDate.format('yyyy-MM-dd h:m:s'),
      orderPeriod_open: wx.getStorageSync('orderPeriod_open'),
      order_pay_user_balance: wx.getStorageSync('order_pay_user_balance'),
      zt_open_hx: wx.getStorageSync('zt_open_hx'),
      create_order_ext: wx.getStorageSync('create_order_ext'),
      needBindMobile: wx.getStorageSync('needBindMobile'),
    }
    if (e.orderType) {
      _data.orderType = e.orderType
    }
    if (e.pingtuanOpenId) {
      _data.pingtuanOpenId = e.pingtuanOpenId
    }
    if (e.vop == 1) {
      _data.isVop = true // 购物车中选中的是供应商商品
    }
    if (e.shopCarType) {
      _data.shopCarType = e.shopCarType
    }
    if (e.shopCarType == 1) {
      _data.isVop = true // 供应商商品立即购买
    }
    this.setData(_data)
    this.getUserApiInfo()
    this.cardMyList()
  },
  async userAmount() {
    const res = await WXAPI.userAmount(wx.getStorageSync('token'))
    const order_pay_user_balance = wx.getStorageSync('order_pay_user_balance')
    if (res.code == 0) {
      this.setData({
        balance: order_pay_user_balance == '1' ? res.data.balance : 0,
        userScore: res.data.score
      })
    }
  },
  getDistrictId: function (obj, aaa) {
    if (!obj) {
      return "";
    }
    if (!aaa) {
      return "";
    }
    return aaa;
  },
  remarkChange(e) {
    this.data.remark = e.detail.value
  },
  async goCreateOrder() {
    if (this.data.hasDeliveryConflict) {
      wx.showToast({
        title: '仅快递商品和仅自提商品不能一起下单，请拆分订单',
        icon: 'none'
      })
      return
    }
    this.setData({
      btnLoading: true
    })
    // 检测实名认证状态
    if (wx.getStorageSync('needIdCheck') == 1) {
      const res = await WXAPI.userDetail(wx.getStorageSync('token'))
      if (res.code == 0 && !res.data.base.isIdcardCheck) {
        wx.navigateTo({
          url: '/pages/idCheck/index',
        })
        this.setData({
          btnLoading: false
        })
        return
      }
    }
    const subscribe_ids = wx.getStorageSync('subscribe_ids')
    if (subscribe_ids) {
      wx.requestSubscribeMessage({
        tmplIds: subscribe_ids.split(','),
        success(res) {
          console.log(res)
        },
        fail(e) {
          console.error(e)
        },
        complete: (e) => {
          this.createOrder(true)
        },
      })
    } else {
      this.createOrder(true)
    }
  },
  async createOrder(e) {
    // shopCarType: 0 //0自营购物车，1云货架购物车
    const loginToken = wx.getStorageSync('token') // 用户登录 token
    const postData = {
      token: loginToken,
      goodsJsonStr: this.data.goodsJsonStr,
      remark: this.data.remark,
      peisongType: this.data.peisongType,
      goodsType: this.data.isVop ? 1 : this.data.shopCarType,
      cardId: this.data.cardId,
    }
    const needsShippingAddress = this.data.deliveryMode == 'express' ||
      (this.data.deliveryMode == 'optional' && postData.peisongType == 'kd' && this.data.isNeedLogistics > 0)
    if (this.data.deductionScore != '-1') {
      postData.deductionScore = this.data.deductionScore
    }
    if (this.data.cardId == '0') {
      postData.cardId = ''
    }
    if (this.data.dyopen == 1) {
      const orderPeriod = {
        unit: this.data.dyunit,
        duration: this.data.dyduration,
        dateStart: this.data.dateStart,
        times: this.data.dytimes,
        autoPay: true
      }
      postData.orderPeriod = JSON.stringify(orderPeriod)
    }
    if (this.data.kjId) {
      postData.kjid = this.data.kjId
    }
    if (this.data.pingtuanOpenId) {
      postData.pingtuanOpenId = this.data.pingtuanOpenId
    }
    // 接龙订单：用户从接龙详情页进来后 storage 中会存有 listingId
    const _listingId = wx.getStorageSync('listingId')
    if (_listingId) {
      postData.listingId = _listingId
    }
    if (postData.peisongType == 'kd' && this.data.curAddressData && this.data.curAddressData.provinceId) {
      postData.provinceId = this.data.curAddressData.provinceId;
    }
    if (postData.peisongType == 'kd' && this.data.curAddressData && this.data.curAddressData.cityId) {
      postData.cityId = this.data.curAddressData.cityId;
    }
    if (postData.peisongType == 'kd' && this.data.curAddressData && this.data.curAddressData.districtId) {
      postData.districtId = this.data.curAddressData.districtId;
    }
    if (postData.peisongType == 'kd' && this.data.curAddressData && this.data.curAddressData.streetId) {
      postData.streetId = this.data.curAddressData.streetId;
    }
    if ((this.data.shopCarType == 1 || this.data.isVop) && needsShippingAddress && this.data.curAddressData) {
      // vop 快递商品需要地址来计算运费
      postData.address = this.data.curAddressData.address;
      postData.linkMan = this.data.curAddressData.linkMan;
      postData.mobile = this.data.curAddressData.mobile;
      postData.code = this.data.curAddressData.code;
    }
    if (e && needsShippingAddress) {
      if (!this.data.curAddressData) {
        wx.hideLoading();
        wx.showToast({
          title: '请设置收货地址',
          icon: 'none'
        })
        this.setData({
          btnLoading: false
        })
        return;
      }
      if (postData.peisongType == 'kd') {
        postData.address = this.data.curAddressData.address;
        postData.linkMan = this.data.curAddressData.linkMan;
        postData.mobile = this.data.curAddressData.mobile;
        postData.code = this.data.curAddressData.code;
      }
    }
    if (this.data.couponUseMultiple && this.data.selectedCoupons.length > 0) {
      postData.couponId = this.data.selectedCoupons.map(c => c.id).join(',');
    } else if (this.data.curCoupon) {
      postData.couponId = this.data.curCoupon.id;
    }
    if (!e) {
      postData.calculate = "true";
    } else {
      if (postData.peisongType == 'zq' && (!this.data.shops || this.data.shops.length == 0 || this.data.shopIndex < 0)) {
        wx.showToast({
          title: '请选择自提门店',
          icon: 'none'
        })
        this.setData({
          btnLoading: false
        })
        return;
      }
      const extJsonStr = {}
      if (this.data.extRequired && this.data.extRequired.length > 0) {
        const extRequiredMap = this.data.extRequiredMap
        if (!extRequiredMap) {
          wx.showToast({
            title: '请填写必填项',
            icon: 'none'
          })
          this.setData({
            btnLoading: false
          })
          return;
        }
        this.data.extRequired.forEach(k => {
          if (!extRequiredMap[k]) {
            wx.showToast({
              title: '请填写' + k,
              icon: 'none'
            })
            this.setData({
              btnLoading: false
            })
            return;
          }
          extJsonStr[k] = extRequiredMap[k]
        })
      }
      if (postData.peisongType == 'zq') {
        if (!this.data.name) {
          wx.showToast({
            title: '请填写联系人',
            icon: 'none'
          })
          this.setData({
            btnLoading: false
          })
          return;
        }
        if (!this.data.mobile) {
          wx.showToast({
            title: '请填写联系电话',
            icon: 'none'
          })
          this.setData({
            btnLoading: false
          })
          return;
        }
        extJsonStr['联系人'] = this.data.name
        extJsonStr['联系电话'] = this.data.mobile
        postData.isCanHx = this.data.zt_open_hx == '1' ? true : false
      }
      if (postData.peisongType == 'zq' && this.data.shops) {
        postData.shopIdZt = this.data.shops[this.data.shopIndex].id
        postData.shopNameZt = this.data.shops[this.data.shopIndex].name
      }
      postData.extJsonStr = JSON.stringify(extJsonStr)
      if (this.data.isVirtualOrder) {
        postData.isCanHx = true
      }
    }
    const shopList = this.data.shopList
    let totalRes = {
      code: 0,
      msg: 'success',
      data: {
        score: 0,
        amountReal: 0,
        orderIds: []
      }
    }
    if (shopList && shopList.length > 1) {
      // 多门店的商品下单
      let totalScoreToPay = 0
      let isNeedLogistics = false
      let allGoodsAndYunPrice = 0
      let yunPrice = 0
      let amountLogistics2 = 0
      let deductionMoney = 0
      let couponAmount = 0
      let goodsAdditionalPriceMap = {}
      for (let index = 0; index < shopList.length; index++) {
        const curShop = shopList[index]
        console.log(curShop);
        postData.filterShopId = curShop.id
        if (this.data.couponUseMultiple && curShop.selectedCoupons && curShop.selectedCoupons.length > 0) {
          postData.couponId = curShop.selectedCoupons.map(c => c.id).join(',')
        } else if (curShop.curCoupon) {
          postData.couponId = curShop.curCoupon.id
        } else {
          postData.couponId = ''
        }
        const res = await WXAPI.orderCreate(postData)
        this.data.pageIsEnd = true
        if (res.code != 0) {
          this.data.pageIsEnd = false
          wx.showModal({
            title: '错误',
            content: res.msg,
            showCancel: false
          })
          this.setData({
            btnLoading: false
          })
          return;
        }
        totalRes.data.score += res.data.score
        totalRes.data.amountReal += res.data.amountReal
        totalRes.data.orderIds.push(res.data.id)
        console.log('e:', e);
        if (!e) {
          curShop.hasNoCoupons = true
          console.log(curShop);
          if (res.data.couponUserList) {
            curShop.hasNoCoupons = false
            res.data.couponUserList.forEach(ele => {
              let moneyUnit = '元'
              if (ele.moneyType == 1) {
                moneyUnit = '%'
              }
              if (ele.moneyHreshold) {
                ele.nameExt = ele.name + ' [面值' + ele.money + moneyUnit + '，满' + ele.moneyHreshold + '元可用]'
              } else {
                ele.nameExt = ele.name + ' [面值' + ele.money + moneyUnit + ']'
              }
            })
            curShop.curCouponShowText = '请选择使用优惠券'
            curShop.coupons = res.data.couponUserList
            if (res.data.couponId && res.data.couponId.length > 0) {
              if (this.data.couponUseMultiple) {
                const selectedCoupons = []
                res.data.couponId.forEach(cid => {
                  const found = curShop.coupons.find(ele => ele.id == cid)
                  if (found) {
                    found.checked = true
                    selectedCoupons.push(found)
                  }
                })
                curShop.selectedCoupons = selectedCoupons
                curShop.curCoupon = selectedCoupons.length > 0 ? selectedCoupons[0] : null
                curShop.curCouponShowText = selectedCoupons.length > 0
                  ? '已选择' + selectedCoupons.length + '张优惠券'
                  : '请选择使用优惠券'
              } else {
                curShop.curCoupon = curShop.coupons.find(ele => { return ele.id == res.data.couponId[0] })
                curShop.curCouponShowText = curShop.curCoupon.nameExt
              }
            }
          }
          shopList.splice(index, 1, curShop)
          // 计算积分抵扣规则 userScore
          let scoreDeductionRules = res.data.scoreDeductionRules
          if (scoreDeductionRules) {
            // 如果可叠加，计算可抵扣的最大积分数
            scoreDeductionRules.forEach(ele => {
              if (ele.loop) {
                let loopTimes = Math.floor(this.data.userScore / ele.score) // 按剩余积分取最大
                let loopTimesMax = Math.floor((res.data.amountTotle + res.data.deductionMoney) / ele.money) // 按金额取最大
                if (loopTimes > loopTimesMax) {
                  loopTimes = loopTimesMax
                }
                ele.score = ele.score * loopTimes
                ele.money = ele.money * loopTimes
              }
            })
            // 剔除积分数为0的情况
            scoreDeductionRules = scoreDeductionRules.filter(ele => {
              return ele.score > 0
            })
            curShop.scoreDeductionRules = scoreDeductionRules
            shopList.splice(index, 1, curShop)
          }
          totalScoreToPay += res.data.score
          if (res.data.isNeedLogistics) {
            isNeedLogistics = true
          }
          allGoodsAndYunPrice += res.data.amountReal
          yunPrice += res.data.amountLogistics
          amountLogistics2 += res.data.amountLogistics2 || 0
          deductionMoney += res.data.deductionMoney
          couponAmount += res.data.couponAmount
          goodsAdditionalPriceMap = Object.assign(goodsAdditionalPriceMap, res.data.goodsAdditionalPriceMap)
        }
      }
      this.setData({
        shopList,
        totalScoreToPay,
        isNeedLogistics,
        allGoodsAndYunPrice,
        goodsAdditionalPriceMap,
        yunPrice,
        amountLogistics2,
        hasNoCoupons: true,
        deductionMoney,
        couponAmount
      });
    } else {
      // 单门店单商品下单
      if (shopList && shopList.length == 1) {
        if (this.data.couponUseMultiple && shopList[0].selectedCoupons && shopList[0].selectedCoupons.length > 0) {
          postData.couponId = shopList[0].selectedCoupons.map(c => c.id).join(',')
        } else if (shopList[0].curCoupon) {
          postData.couponId = shopList[0].curCoupon.id
        } else {
          postData.couponId = ''
        }
      }
      const res = await WXAPI.orderCreate(postData)
      this.data.pageIsEnd = true
      if (res.code != 0) {
        this.data.pageIsEnd = false
        wx.showModal({
          title: '错误',
          content: res.msg,
          showCancel: false
        })
        this.setData({
          btnLoading: false
        })
        return;
      }
      totalRes = res
      if (!e) {
        let hasNoCoupons = true
        let coupons = null
        if (res.data.couponUserList) {
          hasNoCoupons = false
          res.data.couponUserList.forEach(ele => {
            let moneyUnit = '元'
            if (ele.moneyType == 1) {
              moneyUnit = '%'
            }
            if (ele.moneyHreshold) {
              ele.nameExt = ele.name + ' [面值' + ele.money + moneyUnit + '，满' + ele.moneyHreshold + '元可用]'
            } else {
              ele.nameExt = ele.name + ' [面值' + ele.money + moneyUnit + ']'
            }
          })
          coupons = res.data.couponUserList
          if (shopList && shopList.length == 1 && !hasNoCoupons) {
            hasNoCoupons = true
            const curShop = shopList[0]
            curShop.hasNoCoupons = false
            curShop.curCouponShowText = '请选择使用优惠券'
            curShop.coupons = res.data.couponUserList
            if (res.data.couponId && res.data.couponId.length > 0) {
              if (this.data.couponUseMultiple) {
                const selectedCoupons = []
                res.data.couponId.forEach(cid => {
                  const found = curShop.coupons.find(ele => ele.id == cid)
                  if (found) {
                    found.checked = true
                    selectedCoupons.push(found)
                  }
                })
                curShop.selectedCoupons = selectedCoupons
                curShop.curCoupon = selectedCoupons.length > 0 ? selectedCoupons[0] : null
                curShop.curCouponShowText = selectedCoupons.length > 0
                  ? '已选择' + selectedCoupons.length + '张优惠券'
                  : '请选择使用优惠券'
              } else {
                curShop.curCoupon = curShop.coupons.find(ele => { return ele.id == res.data.couponId[0] })
                curShop.curCouponShowText = curShop.curCoupon.nameExt
              }
            }
            shopList[0] = curShop
          }
        }
        // 计算积分抵扣规则 userScore
        let scoreDeductionRules = res.data.scoreDeductionRules
        if (scoreDeductionRules) {
          // 如果可叠加，计算可抵扣的最大积分数
          scoreDeductionRules.forEach(ele => {
            if (ele.loop) {
              let loopTimes = Math.floor(this.data.userScore / ele.score) // 按剩余积分取最大
              let loopTimesMax = Math.floor((res.data.amountTotle + res.data.deductionMoney) / ele.money) // 按金额取最大
              if (loopTimes > loopTimesMax) {
                loopTimes = loopTimesMax
              }
              ele.score = ele.score * loopTimes
              ele.money = ele.money * loopTimes
            }
          })
          // 剔除积分数为0的情况
          scoreDeductionRules = scoreDeductionRules.filter(ele => {
            return ele.score > 0
          })
        }
        this.setData({
          shopList,
          totalScoreToPay: res.data.score,
          isNeedLogistics: res.data.isNeedLogistics,
          allGoodsAndYunPrice: res.data.amountReal,
          goodsAdditionalPriceMap: res.data.goodsAdditionalPriceMap,
          yunPrice: res.data.amountLogistics,
          amountLogistics2: res.data.amountLogistics2,
          hasNoCoupons,
          coupons,
          deductionMoney: res.data.deductionMoney,
          couponAmount: res.data.couponAmount,
          scoreDeductionRules
        })
      }
    }
    if (!e) {
      this.data.pageIsEnd = false
      return
    }
    if (e && "buyNow" != this.data.orderType) {
      // 清空购物车数据
      const keyArrays = []
      this.data.goodsList.forEach(ele => {
        keyArrays.push(ele.key)
      })
      WXAPI.shippingCarInfoRemoveItem(loginToken, keyArrays.join())
    }
    this.processAfterCreateOrder(totalRes)
  },
  async processAfterCreateOrder(res) {
    this.setData({
      btnLoading: false
    })
    if (res.data.status != 0) {
      wx.redirectTo({
        url: "/pages/order-list/index"
      })
      return
    }
    let orderId = ''
    if (res.data.orderIds && res.data.orderIds.length > 0) {
      orderId = res.data.orderIds.join()
    } else {
      orderId = res.data.id
    }
    // 直接弹出支付，取消支付的话，去订单列表
    await this.userAmount()
    const balance = this.data.balance
    const userScore = this.data.userScore
    if (userScore < res.data.score) {
      wx.showModal({
        title: '提示',
        content: '您当前可用积分不足，请稍后前往订单管理进行支付',
        showCancel: false,
        success: res2 => {
          wx.redirectTo({
            url: "/pages/order-list/index"
          })
        }
      })
      return
    }
    if (balance || res.data.amountReal * 1 == 0) {
      // 有余额
      const money = (res.data.amountReal * 1 - balance * 1).toFixed(2)
      if (money <= 0) {
        // 余额足够
        wx.showModal({
          title: '请确认支付',
          content: `您当前可用余额¥${balance}，使用余额支付¥${res.data.amountReal}？`,
          confirmText: "确认支付",
          cancelText: "暂不付款",
          success: res2 => {
            if (res2.confirm) {
              // 使用余额支付
              WXAPI.orderPay(wx.getStorageSync('token'), orderId).then(res3 => {
                if (res3.code != 0) {
                  wx.showToast({
                    title: res3.msg,
                    icon: 'none'
                  })
                  return
                }
                wx.redirectTo({
                  url: "/pages/order-list/index"
                })
              })
            } else {
              wx.redirectTo({
                url: "/pages/order-list/index"
              })
            }
          }
        })
      } else {
        // 余额不够
        wx.showModal({
          title: '请确认支付',
          content: `您当前可用余额¥${balance}，仍需支付¥${money}`,
          confirmText: "确认支付",
          cancelText: "暂不付款",
          success: res2 => {
            if (res2.confirm) {
              // 使用余额支付
              this.setData({
                orderId,
                money,
                paymentShow: true,
                nextAction: {
                  type: 0,
                  id: orderId
                }
              })
            } else {
              wx.redirectTo({
                url: "/pages/order-list/index"
              })
            }
          }
        })
      }
    } else {
      // 没余额
      this.setData({
        orderId,
        money: res.data.amountReal,
        paymentShow: true,
        nextAction: {
          type: 0,
          id: orderId
        }
      })
    }
  },
  async initShippingAddress() {
    const res = await WXAPI.defaultAddress(wx.getStorageSync('token'))
    if (res.code == 0) {
      this.setData({
        curAddressData: res.data.info
      });
    } else {
      this.setData({
        curAddressData: null
      });
    }
    this.processYunfei();
  },
  processYunfei() {
    var goodsList = this.data.goodsList
    if (goodsList.length == 0) {
      return
    }
    // 配送冲突订单跳过运费试算，不调用试算接口
    if (this.data.hasDeliveryConflict) {
      const goodsJsonStr = goodsList.map(item => ({
        propertyChildIds: item.propertyChildIds || '',
        goodsId: this.data.isVop ? item.yyId : item.goodsId,
        number: item.number,
        logisticsType: 0,
        inviter_id: 0
      }))
      this.setData({
        isNeedLogistics: 0,
        goodsJsonStr: JSON.stringify(goodsJsonStr)
      })
      return
    }
    const goodsJsonStr = []
    var isNeedLogistics = 0;

    let inviter_id = 0;
    let inviter_id_storge = wx.getStorageSync('referrer');
    if (inviter_id_storge) {
      inviter_id = inviter_id_storge;
    }
    for (let i = 0; i < goodsList.length; i++) {
      let carShopBean = goodsList[i];
      if (carShopBean.logistics || carShopBean.logisticsId) {
        isNeedLogistics = 1;
      }

      const _goodsJsonStr = {
        propertyChildIds: carShopBean.propertyChildIds
      }
      if (carShopBean.sku && carShopBean.sku.length > 0) {
        let propertyChildIds = ''
        carShopBean.sku.forEach(option => {
          propertyChildIds = propertyChildIds + ',' + option.optionId + ':' + option.optionValueId
        })
        _goodsJsonStr.propertyChildIds = propertyChildIds
      }
      if (carShopBean.additions && carShopBean.additions.length > 0) {
        let goodsAdditionList = []
        carShopBean.additions.forEach(option => {
          goodsAdditionList.push({
            pid: option.pid,
            id: option.id
          })
        })
        _goodsJsonStr.goodsAdditionList = goodsAdditionList
      }
      if (this.data.isVop) {
        // 供应商商品：goodsId 传供应商商品编号（yyId），nativeGoodsId 传商城内的商品 id
        _goodsJsonStr.goodsId = carShopBean.yyId
        _goodsJsonStr.nativeGoodsId = carShopBean.goodsId
      } else {
        _goodsJsonStr.goodsId = carShopBean.goodsId
      }
      _goodsJsonStr.number = carShopBean.number
      _goodsJsonStr.logisticsType = 0
      _goodsJsonStr.inviter_id = inviter_id
      goodsJsonStr.push(_goodsJsonStr)

    }
    if (this.data.shopCarType == 1 || this.data.isVop) {
      // vop 商品必须快递
      isNeedLogistics = 1
    }
    this.setData({
      isNeedLogistics: isNeedLogistics,
      goodsJsonStr: JSON.stringify(goodsJsonStr)
    });
    this.createOrder();
  },
  addAddress: function () {
    wx.navigateTo({
      url: "/pages/address-add/index"
    })
  },
  selectAddress: function () {
    wx.navigateTo({
      url: "/pages/select-address/index"
    })
  },
  bindChangeCoupon: function (e) {
    const selIndex = e.detail.value;
    this.setData({
      curCoupon: this.data.coupons[selIndex],
      curCouponShowText: this.data.coupons[selIndex].nameExt
    });
    this.processYunfei()
  },
  bindChangeCouponShop: function (e) {
    const selIndex = e.detail.value;
    const shopIndex = e.currentTarget.dataset.sidx
    const shopList = this.data.shopList
    const curshop = shopList[shopIndex]
    curshop.curCoupon = curshop.coupons[selIndex]
    curshop.curCouponShowText = curshop.coupons[selIndex].nameExt
    shopList.splice(shopIndex, 1, curshop)
    this.setData({
      shopList
    });
    this.processYunfei()
  },
  radioChange(e) {
    // 强制快递或强制自提时，不允许用户手动切换
    if (this.data.deliveryMode == 'express' || this.data.deliveryMode == 'pickup') {
      return
    }
    this.setData({
      peisongType: e.detail.value
    })
    this.processYunfei()
    if (e.detail.value == 'zq') {
      this.fetchShops()
    }
  },
  dyChange(e) {
    this.setData({
      dyopen: e.detail.value
    })
  },
  dyunitChange(e) {
    this.setData({
      dyunit: e.detail.value
    })
  },
  cancelLogin() {
    wx.navigateBack()
  },
  async fetchShops() {
    const res = await WXAPI.fetchShops()
    if (res.code == 0) {
      let shopIndex = this.data.shopIndex
      const shopInfo = wx.getStorageSync('shopInfo')
      if (shopInfo) {
        shopIndex = res.data.findIndex(ele => {
          return ele.id == shopInfo.id
        })
      }
      this.setData({
        shops: res.data,
        shopIndex
      })
    }
  },
  shopSelect(e) {
    this.setData({
      shopIndex: e.detail.value
    })
  },
  goMap() {
    const _this = this
    const shop = this.data.shops[this.data.shopIndex]
    const latitude = shop.latitude
    const longitude = shop.longitude
    wx.openLocation({
      latitude,
      longitude,
      scale: 18
    })
  },
  callMobile() {
    const shop = this.data.shops[this.data.shopIndex]
    wx.makePhoneCall({
      phoneNumber: shop.linkPhone,
    })
  },
  async getUserApiInfo() {
    const res = await WXAPI.userDetail(wx.getStorageSync('token'))
    if (res.code == 0) {
      let bindMobileStatus = res.data.base.mobile ? 1 : 2 // 账户绑定的手机号码状态
      if (this.data.needBindMobile != 1) {
        bindMobileStatus = 1
      }
      this.setData({
        bindMobileStatus,
        mobile: res.data.base.mobile,
        name: res.data.base.nick,
      })
    }
  },
  bindMobile() {
    this.setData({
      bindMobileShow: true
    })
  },
  bindMobileOk(e) {
    console.log(e.detail); // 这里是组件里data的数据
    this.setData({
      bindMobileShow: false,
      mobile: e.detail.mobile,
      bindMobileStatus: 1
    })
  },
  bindMobileCancel() {
    this.setData({
      bindMobileShow: false
    })
  },
  deductionScoreChange(event) {
    this.setData({
      deductionScore: event.detail,
    })
    this.processYunfei()
  },
  deductionScoreClick(event) {
    const {
      name
    } = event.currentTarget.dataset;
    this.setData({
      deductionScore: name,
    })
    this.processYunfei()
  },
  cardChange(event) {
    this.setData({
      cardId: event.detail,
    })
    this.processYunfei()
  },
  cardClick(event) {
    const {
      name
    } = event.currentTarget.dataset;
    this.setData({
      cardId: name,
    })
    this.processYunfei()
  },
  dateStartclick(e) {
    this.setData({
      dateStartpop: true
    })
  },
  dateStartconfirm(e) {
    const d = new Date(e.detail)
    this.setData({
      dateStart: d.format('yyyy-MM-dd h:m:s'),
      dateStartpop: false
    })
    console.log(e);
  },
  dateStartcancel(e) {
    this.setData({
      dateStartpop: false
    })
  },
  async cardMyList() {
    const res = await WXAPI.cardMyList(wx.getStorageSync('token'))
    if (res.code == 0) {
      const myCards = res.data.filter(ele => { return ele.status == 0 && ele.amount > 0 && ele.cardInfo.refs })
      if (myCards.length > 0) {
        this.setData({
          myCards: res.data
        })
      }
    }
  },
  paymentOk(e) {
    console.log(e.detail); // 这里是组件里data的数据
    // 接龙订单支付完成后清除 listingId，避免影响后续普通订单
    wx.removeStorageSync('listingId')
    this.setData({
      paymentShow: false
    })
    wx.redirectTo({
      url: '/pages/order-list/index',
    })
  },
  paymentCancel() {
    this.setData({
      paymentShow: false
    })
  },
  extRequiredChange(e) {
    let extRequiredMap = this.data.extRequiredMap
    if (!extRequiredMap) {
      extRequiredMap = {}
    }
    extRequiredMap[e.target.dataset.name] = e.detail
    console.log(extRequiredMap);
    this.setData({
      extRequiredMap
    })
  },
  
  // 显示优惠券选择弹窗
  showCouponPicker() {
    const coupons = this.data.coupons
    const selectedCoupons = this.data.selectedCoupons || []
    // 同步 checked 状态
    coupons.forEach(c => {
      c.checked = selectedCoupons.some(s => s.id == c.id)
    })
    this.setData({
      coupons,
      couponPickerShow: true
    })
  },
  
  // 关闭优惠券选择弹窗
  closeCouponPicker() {
    this.setData({
      couponPickerShow: false
    })
  },
  
  // 选择优惠券
  selectCoupon(e) {
    const index = e.currentTarget.dataset.index
    const selectedCoupon = this.data.coupons[index]
    if (this.data.couponUseMultiple) {
      // 多选模式：切换选中状态，不立即触发计算
      let selectedCoupons = this.data.selectedCoupons.slice()
      const coupons = this.data.coupons
      const existIndex = selectedCoupons.findIndex(c => c.id == selectedCoupon.id)
      if (existIndex > -1) {
        selectedCoupons.splice(existIndex, 1)
        coupons[index].checked = false
      } else {
        selectedCoupons.push(selectedCoupon)
        coupons[index].checked = true
      }
      const curCouponShowText = selectedCoupons.length > 0
        ? '已选择' + selectedCoupons.length + '张优惠券'
        : '请选择使用优惠券'
      this.setData({
        coupons,
        selectedCoupons,
        curCoupon: selectedCoupons.length > 0 ? selectedCoupons[0] : null,
        curCouponShowText
      })
      // 多选模式下不立即触发 processYunfei，等确认按钮再触发
    } else {
      // 单选模式
      const coupons = this.data.coupons
      coupons.forEach(c => { c.checked = false })
      coupons[index].checked = true
      this.setData({
        coupons,
        curCoupon: selectedCoupon,
        selectedCoupons: [selectedCoupon],
        curCouponShowText: selectedCoupon.nameExt,
        couponPickerShow: false
      })
      this.processYunfei()
    }
  },

  // 多选模式确认选择
  confirmCouponPicker() {
    this.setData({
      couponPickerShow: false
    })
    this.processYunfei()
  },
  
  // 选择不使用优惠券
  selectNoCoupon() {
    const coupons = this.data.coupons
    coupons.forEach(c => { c.checked = false })
    this.setData({
      coupons,
      curCoupon: null,
      selectedCoupons: [],
      curCouponShowText: '请选择使用优惠券',
      couponPickerShow: false
    })
    this.processYunfei()
  },
  
  // 显示门店优惠券选择弹窗
  showCouponPickerShop(e) {
    const shopIndex = e.currentTarget.dataset.sidx
    const shopList = this.data.shopList
    const currentShop = shopList[shopIndex]
    const currentShopCoupons = (currentShop.coupons || []).slice()
    const shopSelectedCoupons = currentShop.selectedCoupons || []
    // 同步 checked 状态
    currentShopCoupons.forEach(c => {
      c.checked = shopSelectedCoupons.some(s => s.id == c.id)
    })
    
    this.setData({
      currentShopIndex: shopIndex,
      currentShopCoupons,
      currentShopSelectedCoupon: currentShop.curCoupon || null,
      couponPickerShopShow: true
    })
  },
  
  // 关闭门店优惠券选择弹窗
  closeCouponPickerShop() {
    this.setData({
      couponPickerShopShow: false
    })
  },
  
  // 选择门店优惠券
  selectCouponShop(e) {
    const index = e.currentTarget.dataset.index
    const selectedCoupon = this.data.currentShopCoupons[index]
    const shopIndex = this.data.currentShopIndex
    const shopList = this.data.shopList
    const curshop = shopList[shopIndex]
    
    if (this.data.couponUseMultiple) {
      // 多选模式：只更新选中状态，不触发计算
      let shopSelectedCoupons = curshop.selectedCoupons || []
      shopSelectedCoupons = shopSelectedCoupons.slice()
      const currentShopCoupons = this.data.currentShopCoupons
      const existIndex = shopSelectedCoupons.findIndex(c => c.id == selectedCoupon.id)
      if (existIndex > -1) {
        shopSelectedCoupons.splice(existIndex, 1)
        currentShopCoupons[index].checked = false
      } else {
        shopSelectedCoupons.push(selectedCoupon)
        currentShopCoupons[index].checked = true
      }
      curshop.selectedCoupons = shopSelectedCoupons
      curshop.coupons = currentShopCoupons
      curshop.curCoupon = shopSelectedCoupons.length > 0 ? shopSelectedCoupons[0] : null
      curshop.curCouponShowText = shopSelectedCoupons.length > 0
        ? '已选择' + shopSelectedCoupons.length + '张优惠券'
        : '请选择使用优惠券'
      shopList.splice(shopIndex, 1, curshop)
      this.setData({
        shopList,
        currentShopCoupons,
        currentShopSelectedCoupon: curshop.curCoupon
      })
      // 多选模式下不立即触发 processYunfei，等确认按钮再触发
    } else {
      // 单选模式
      curshop.curCoupon = selectedCoupon
      curshop.selectedCoupons = [selectedCoupon]
      curshop.curCouponShowText = selectedCoupon.nameExt
      shopList.splice(shopIndex, 1, curshop)
      this.setData({
        shopList,
        couponPickerShopShow: false
      })
      this.processYunfei()
    }
  },

  // 多选模式门店优惠券确认选择
  confirmCouponPickerShop() {
    this.setData({
      couponPickerShopShow: false
    })
    this.processYunfei()
  },
  
  // 选择不使用门店优惠券
  selectNoCouponShop() {
    const shopIndex = this.data.currentShopIndex
    const shopList = this.data.shopList
    const curshop = shopList[shopIndex]
    const currentShopCoupons = this.data.currentShopCoupons
    currentShopCoupons.forEach(c => { c.checked = false })
    
    curshop.curCoupon = null
    curshop.selectedCoupons = []
    curshop.coupons = currentShopCoupons
    curshop.curCouponShowText = '请选择使用优惠券'
    shopList.splice(shopIndex, 1, curshop)
    
    this.setData({
      shopList,
      currentShopCoupons,
      currentShopSelectedCoupon: null,
      couponPickerShopShow: false
    })
    this.processYunfei()
  },
  
  // 显示口令兑换弹窗
  showExchangeCoupon() {
    this.setData({
      exchangeCouponShow: true,
      exchangeNumber: '',
      exchangePwd: ''
    })
  },
  
  // 关闭口令兑换弹窗
  closeExchangeCoupon() {
    this.setData({
      exchangeCouponShow: false
    })
  },
  
  closeUsedCoupon() {
    this.setData({
      usedCouponShow: false
    })
  },
  // 确认兑换优惠券
  async confirmExchangeCoupon() {
    if (!this.data.exchangeNumber) {
      wx.showToast({
        title: '请输入券号',
        icon: 'none'
      })
      return
    }
    if (!this.data.exchangePwd) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '兑换中...',
    })
    
    const res = await WXAPI.exchangeCoupons(
      wx.getStorageSync('token'), 
      this.data.exchangeNumber, 
      this.data.exchangePwd
    )
    
    wx.hideLoading()
    
    if (res.code == 40002) {
      // 口令已兑换过，展示优惠券使用情况
      this.setData({
        exchangeCouponShow: false,
        usedCouponShow: true,
        usedCoupon: res.data,
        usedCouponMsg: res.msg
      })
    } else if (res.code != 0) {
      wx.showToast({
        title: res.msg,
        icon: 'none'
      })
    } else {
      wx.showToast({
        title: '兑换成功',
        icon: 'success'
      })
      this.setData({
        exchangeCouponShow: false
      })
      // 重新加载优惠券列表
      this.processYunfei()
    }
  },
})