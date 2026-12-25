// 统一的客服页跳转入口
// card: 可选的商品信息 { title, img, path }，在客服页点击“人工客服”时作为消息卡片带给客服
function open(card) {
  const query = card ? ['title', 'img', 'path']
    .filter(key => card[key])
    .map(key => `${key}=${encodeURIComponent(card[key])}`)
    .join('&') : ''
  wx.navigateTo({
    url: '/packageKefu/pages/chat/index' + (query ? '?' + query : '')
  })
}

module.exports = { open }
