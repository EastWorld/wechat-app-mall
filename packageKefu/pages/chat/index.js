const BOT = require('../../utils/bot')
const CONFIG = require('../../../config.js')

Page({
  data: {
    mallName: '',
    messages: [],
    inputValue: '',
    sending: false,
    keyboardHeight: 0,
    scrollTarget: '',
    card: null, // 来源商品卡片
    customerServiceType: '',
    kfTel: '',
    kfQrcode: '',
    showQrcode: false,
    quickQuestions: ['如何申请退款？', '多久可以发货？', '怎么查询物流？', '优惠券怎么使用？']
  },
  onLoad(options) {
    const card = options.title ? {
      title: decodeURIComponent(options.title),
      img: decodeURIComponent(options.img || ''),
      path: decodeURIComponent(options.path || '')
    } : null
    this.messageId = 0
    this.setData({
      card,
      mallName: wx.getStorageSync('mallName') || '',
      customerServiceType: CONFIG.customerServiceType,
      kfTel: wx.getStorageSync('kf_tel') || '',
      kfQrcode: wx.getStorageSync('kf_qrcode') || ''
    })
  },
  onHide() {
    this.cancelReply()
  },
  onUnload() {
    this.cancelReply()
  },
  // 离开页面时结束轮询
  cancelReply() {
    const task = this.task
    if (!task) {
      return
    }
    this.task = null
    task.cancelled = true
    this.setData({
      [`messages[${task.index}].text`]: '您已离开页面，本次回复已停止。如仍需解答，请重新发送问题。',
      [`messages[${task.index}].loading`]: false,
      sending: false
    })
  },
  onInput(e) {
    this.setData({ inputValue: e.detail.value })
  },
  onKeyboardHeightChange(e) {
    this.setData({ keyboardHeight: e.detail.height })
    this.scrollToBottom()
  },
  onQuickTap(e) {
    this.send(e.currentTarget.dataset.text)
  },
  onSend() {
    this.send(this.data.inputValue)
  },
  async send(text) {
    const question = (text || '').trim()
    if (!question || this.data.sending) {
      return
    }
    const userMessage = { id: ++this.messageId, role: 'user', text: question }
    const botMessage = { id: ++this.messageId, role: 'bot', text: '', loading: true }
    const botIndex = this.data.messages.length + 1
    this.setData({
      messages: this.data.messages.concat(userMessage, botMessage),
      inputValue: '',
      sending: true
    })
    this.scrollToBottom()
    const task = this.task = { index: botIndex, cancelled: false }
    let answer
    try {
      answer = await BOT.reply(question, () => task.cancelled)
    } catch (error) {
      console.error(error)
      // wx.request 失败时抛出的是 { errMsg }
      answer = error.message || '网络开小差了，请稍后再试。'
    }
    if (task.cancelled) {
      return
    }
    this.task = null
    this.setData({
      [`messages[${botIndex}].text`]: answer,
      [`messages[${botIndex}].loading`]: false,
      sending: false
    })
    this.scrollToBottom()
  },
  scrollToBottom() {
    // 先清空，保证重复设置同一个锚点时也能触发滚动
    this.setData({ scrollTarget: '' }, () => {
      this.setData({ scrollTarget: 'chat-bottom' })
    })
  },
  copyMessage(e) {
    wx.setClipboardData({ data: e.currentTarget.dataset.text })
  },
  // 电话客服
  callService() {
    wx.makePhoneCall({
      phoneNumber: String(this.data.kfTel),
      fail(err) {
        // 用户取消拨打也会进入这里
        console.log(err)
      }
    })
  },
  // 客服二维码
  openQrcode() {
    wx.hideKeyboard()
    this.setData({ showQrcode: true })
  },
  closeQrcode() {
    this.setData({ showQrcode: false })
  },
  // 企业微信人工客服
  humanService() {
    const card = this.data.card
    wx.openCustomerServiceChat({
      extInfo: { url: wx.getStorageSync('customerServiceChatUrl') },
      corpId: wx.getStorageSync('customerServiceChatCorpId'),
      showMessageCard: !!card,
      sendMessageTitle: card ? card.title : '',
      sendMessagePath: card ? card.path : '',
      sendMessageImg: card ? card.img : '',
      fail(err) {
        console.error('企业微信客服打开失败', err)
        wx.showToast({ title: '客服暂不可用', icon: 'none' })
      }
    })
  }
})
