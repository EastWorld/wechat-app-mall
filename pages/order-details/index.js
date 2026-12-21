const WXAPI = require('apifm-wxapi')
const CONFIG = require('../../config.js')

Page({
    data:{
      orderId:0,
      goodsList:[],
      customerServiceType: CONFIG.customerServiceType,
      couponDetailExpanded: false,
    },
    onLoad:function(e){
      // e.id = e.sfsdffd
      // e.payOrderNo = 'ZF2408290780106421'
      this.setData({
        orderId: e.id,
        payOrderNo: e.payOrderNo,
      })
      if (e.payOrderNo) {
        this.payLogs()
      }
    },
    onShow() {
      this.orderDetail()
    },
    async payLogs() {
      wx.showLoading({
        title: '',
      })
      const res = await WXAPI.payLogs({
        token: wx.getStorageSync('token'),
        orderNo: this.data.payOrderNo
      })
      wx.hideLoading()
      if (res.code != 0) {
        wx.showModal({
          content: res.msg,
          showCancel: false
        })
        return
      }
      const nextAction = res.data[0].nextAction
      if(!nextAction) {
        wx.navigateTo({
          url: '/pages/asset/index',
        })
        return
      }
      const _nextAction = JSON.parse(nextAction)
      if (_nextAction.type != 0) {
        wx.navigateTo({
          url: '/pages/asset/index',
        })
        return
      }
      this.setData({
        orderId: _nextAction.id,
      })
      this.orderDetail()
    },
    async orderDetail() {
      if (!this.data.orderId) {
        return
      }
      wx.showLoading({
        title: '',
      })
      const res = await WXAPI.orderDetail(wx.getStorageSync('token'), this.data.orderId)
      wx.hideLoading()
      if (res.code != 0) {
        wx.showModal({
          content: res.msg,
          showCancel: false
        })
        return
      }
      // 绘制核销码
      if (res.data.orderInfo.hxNumber && res.data.orderInfo.status > 0 && res.data.orderInfo.status < 3) {
        this.wxaQrcode(res.data.orderInfo.hxNumber)
      }
      // 子快递单信息
      if (res.data.orderLogisticsShippers) {
        res.data.orderLogisticsShippers.forEach(ele => {
          if (ele.traces) {
            ele.tracesArray = JSON.parse (ele.traces)
            if (ele.tracesArray && ele.tracesArray.length > 0) {
              ele.tracesLast = ele.tracesArray[ele.tracesArray.length - 1].AcceptStation + '\n' + ele.tracesArray[ele.tracesArray.length - 1].AcceptTime
            }
          }
        })
      }
      let iotControl = false
      res.data.goods.forEach(ele => {
        if (ele.iotControl) {
          iotControl = true
        }
      })
      if (iotControl) {
        // 读取IoT设备列表
        this._shopIotDevices()
      }
      let orderStores = null
      if (res.data.orderStores) {
        orderStores = res.data.orderStores.filter(ele => ele.type == 2)
      }
      if (!res.data.extJson || Object.keys(res.data.extJson).length == 0) {
        delete res.data.extJson
      }
      this.setData({
        orderDetail: res.data,
        orderStores
      })
      this.startCountdown(res.data.orderInfo)
    },
    onHide() {
      this.clearCountdown()
    },
    onUnload() {
      this.clearCountdown()
    },
    clearCountdown() {
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer)
        this.countdownTimer = null
      }
    },
    // 待支付且接口返回 nearbyCloseMillis (< 500) 时，展示支付倒计时
    // nearbyCloseMillis 单位为毫秒；阈值 500 为分钟数，换算成毫秒后比较
    startCountdown(orderInfo) {
      this.clearCountdown()
      const THRESHOLD_MILLIS = 500 * 60 * 1000
      const v = orderInfo && orderInfo.nearbyCloseMillis
      if (!orderInfo || orderInfo.status != 0 || v === undefined || v === null || v === '' || Number(v) >= THRESHOLD_MILLIS) {
        this.setData({ countdownShow: false })
        return
      }
      const endAt = Date.now() + Number(v)
      const tick = () => {
        const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
        const mm = Math.floor(left / 60)
        const ss = left % 60
        this.setData({
          countdownShow: true,
          countdownMinutes: Math.max(1, Math.ceil(left / 60)),
          countdownText: (mm < 10 ? '0' + mm : mm) + ':' + (ss < 10 ? '0' + ss : ss)
        })
        if (left <= 0) {
          this.clearCountdown()
          this.orderDetail()
        }
      }
      tick()
      this.countdownTimer = setInterval(tick, 1000)
    },
    toPayTap() {
      if (this.payButtonClicked) {
        wx.showToast({ title: '休息一下~', icon: 'none' })
        return
      }
      this.payButtonClicked = true
      setTimeout(() => {
        this.payButtonClicked = false
      }, 3000)
      const that = this
      const orderInfo = this.data.orderDetail.orderInfo
      const orderId = orderInfo.id
      let money = orderInfo.amountReal
      const needScore = orderInfo.score || 0
      WXAPI.userAmount(wx.getStorageSync('token')).then(function (res) {
        if (res.code != 0) {
          wx.showModal({
            title: '错误',
            content: '无法获取用户资金信息',
            showCancel: false
          })
          return
        }
        if (wx.getStorageSync('order_pay_user_balance') != '1') {
          res.data.balance = 0
        }
        if (res.data.score < needScore) {
          wx.showToast({ title: '您的积分不足，无法支付', icon: 'none' })
          return
        }
        let _msg = '订单金额: ' + money + ' 元'
        if (res.data.balance > 0) {
          _msg += ',可用余额为 ' + res.data.balance + ' 元'
          if (money - res.data.balance > 0) {
            _msg += ',仍需微信支付 ' + (money - res.data.balance).toFixed(2) + ' 元'
          }
        }
        if (needScore > 0) {
          _msg += ',并扣除 ' + needScore + ' 积分'
        }
        money = money - res.data.balance
        wx.showModal({
          title: '请确认支付',
          content: _msg,
          confirmText: '确认支付',
          cancelText: '取消支付',
          success: function (res) {
            if (res.confirm) {
              that._toPayTap(orderId, money)
            }
          }
        })
      })
    },
    _toPayTap(orderId, money) {
      if (money <= 0) {
        // 余额足够，直接支付
        WXAPI.orderPay(wx.getStorageSync('token'), orderId).then(res => {
          if (res.code != 0) {
            wx.showModal({ content: res.msg, showCancel: false })
            return
          }
          this.orderDetail()
        })
      } else {
        this.setData({
          money,
          paymentShow: true,
          nextAction: {
            type: 0,
            id: orderId
          }
        })
      }
    },
    paymentOk() {
      this.setData({ paymentShow: false })
      this.orderDetail()
    },
    paymentCancel() {
      this.setData({ paymentShow: false })
    },
    wuliuDetailsTap:function(e){
      var orderId = e.currentTarget.dataset.id;
      wx.navigateTo({
        url: "/pages/wuliu/index?id=" + orderId
      })
    },
    toggleCouponDetail() {
      this.setData({
        couponDetailExpanded: !this.data.couponDetailExpanded
      })
    },
    confirmBtnTap:function(e){
      let that = this;
      let orderId = this.data.orderId;
      wx.showModal({
          title: '确认您已收到商品？',
          content: '',
          success: function(res) {
            if (res.confirm) {
              WXAPI.orderDelivery(wx.getStorageSync('token'), orderId).then(function (res) {
                if (res.code == 0) {
                  that.orderDetail()
                }
              })
            }
          }
      })
    },
    async submitReputation(e) {
      let that = this;
      let postJsonString = {};
      postJsonString.token = wx.getStorageSync('token');
      postJsonString.orderId = this.data.orderId;
      let reputations = [];
      let i = 0;
      while (e.detail.value["orderGoodsId" + i]) {
        let orderGoodsId = e.detail.value["orderGoodsId" + i];
        let goodReputation = e.detail.value["goodReputation" + i];
        const goodReputationNumber = goodReputation
        let goodReputationRemark = e.detail.value["goodReputationRemark" + i];

        if (!goodReputation) {
          goodReputation = 0
        } else if(goodReputation <= 1) {
          goodReputation = 0
        } else if(goodReputation <= 4) {
          goodReputation = 1
        } else {
          goodReputation = 2
        }

        let reputations_json = {};
        reputations_json.id = orderGoodsId;
        reputations_json.reputation = goodReputation;
        reputations_json.reputationNumber = goodReputationNumber
        reputations_json.remark = goodReputationRemark;
        if (this.data.picsList && this.data.picsList[i] && this.data.picsList[i].length > 0) {
          reputations_json.pics = []
          for (let index = 0; index < this.data.picsList[i].length; index++) {
            const pic = this.data.picsList[i][index];
            const res = await WXAPI.uploadFileV2(wx.getStorageSync('token'), pic.url)
            if (res.code == 0) {
              reputations_json.pics.push(res.data.url)
            }
          }
        }
        reputations.push(reputations_json);
        i++;
      }
      postJsonString.reputations = reputations;
      WXAPI.orderReputation({
        postJsonString: JSON.stringify(postJsonString)
      }).then(function (res) {
        if (res.code == 0) {
          that.orderDetail()
        }
      })
    },
    afterPicRead(e) {
      const idx = e.currentTarget.dataset.idx
      let picsList = this.data.picsList
      if (!picsList) {
        picsList = []
        for (let index = 0; index < this.data.orderDetail.goods.length; index++) {
          picsList[index] = []
        }
      }
      picsList[idx] = picsList[idx].concat(e.detail.file)
      this.setData({
        picsList
      })
    },
    afterPicDel(e) {
      const idx = e.currentTarget.dataset.idx
      let picsList = this.data.picsList
      picsList[idx].splice(e.detail.index, 1)
      this.setData({
        picsList
      })
    },
    async wxaQrcode(hxNumber) {
      // https://www.yuque.com/apifm/nu0f75/ak40es
      const accountInfo = wx.getAccountInfoSync()
      const envVersion = accountInfo.miniProgram.envVersion
      const res = await WXAPI.wxaQrcode({
        scene: hxNumber,
        page: 'pages/order-details/scan-result',
        autoColor: true,
        expireHours: 1,
        env_version: envVersion,
        check_path: envVersion == 'release' ? true : false,
      })
      if (res.code != 0) {
        wx.showModal({
          content: res.msg,
          showCancel: false
        })
        return
      }
      this.setData({
        hxNumberQrcode: res.data
      })
    },
    async _shopIotDevices() {
      // https://www.yuque.com/apifm/nu0f75/ibg4icu15di25hfc
      const res = await WXAPI.shopIotDevices({
        token: wx.getStorageSync('token'),
        orderId: this.data.orderId
      })
      if (res.code == 0) {
        this.setData({
          shopIotDevices: res.data
        })
      }
    },
    async shopIotCmds(e) {
      const idx = e.target.dataset.idx
      const item = this.data.shopIotDevices[idx]
      // https://www.yuque.com/apifm/nu0f75/rek5dwng8b9cdoko
      const res = await WXAPI.shopIotCmds({
        token: wx.getStorageSync('token'),
        orderId: this.data.orderId,
        topic: item.topic
      })
      if (res.code != 0) {
        wx.showModal({
          content: res.msg
        })
        return
      }
      this.setData({
        cmdList: res.data,
        cmdListShow: true
      })
    },
    cmdClose() {
      this.setData({ cmdListShow: false });
    },
  
    async cmdSelect(event) {
      // https://www.yuque.com/apifm/nu0f75/uq495hlq3ho5kw4t
      console.log(event.detail);
      const res = await WXAPI.shopIotExecute({
        token: wx.getStorageSync('token'),
        orderId: this.data.orderId,
        topic: event.detail.topic,
        cmdId: event.detail.id,
      })
      if (res.code != 0) {
        wx.showModal({
          content: res.msg
        })
      } else {
        wx.showToast({
          title: '已发送',
        })
      }
    },
    copyAddressTap() {
      const logistics = this.data.orderDetail && this.data.orderDetail.logistics
      if (!logistics) return
      const parts = [
        logistics.linkMan,
        logistics.mobile,
        logistics.provinceStr,
        logistics.cityStr,
        logistics.areaStr,
        logistics.address
      ].filter(v => v && v.trim())
      const text = parts.join(' ')
      wx.setClipboardData({
        data: text,
        success() {
          wx.showToast({
            title: '地址已复制',
            icon: 'success',
            duration: 1500
          })
        }
      })
    },
    customerService() {
      wx.openCustomerServiceChat({
        extInfo: { url: wx.getStorageSync('customerServiceChatUrl') },
        corpId: wx.getStorageSync('customerServiceChatCorpId'),
        showMessageCard: true,
        success(res) {},
        fail(err) {
          console.error('企业微信客服打开失败', err)
          wx.showToast({ title: '客服暂不可用', icon: 'none' })
        }
      })
    },
})