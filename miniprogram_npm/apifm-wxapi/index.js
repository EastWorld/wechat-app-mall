/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 954
(module) {



/* eslint-disable */
// 小程序开发api接口工具包，https://github.com/gooking/wxapi
var API_BASE_URL = 'https://api.it120.cc';
var COMMON_BASE_URL = 'https://common.apifm.com/';
var CMS_BASE_URL = 'https://cms.apifm.com/';
var subDomain = '-';
var merchantId = '0';
var request = function request(url, needSubDomain, method, data) {
  var _url = API_BASE_URL + (needSubDomain ? '/' + subDomain : '') + url;
  if (url.indexOf("http") == 0) {
    _url = url;
  }
  var header = {
    'Content-Type': 'application/x-www-form-urlencoded'
  };
  return new Promise(function (resolve, reject) {
    wx.request({
      url: _url,
      method: method,
      data: data,
      header: header,
      success: function success(request) {
        resolve(request.data);
      },
      fail: function fail(error) {
        reject(error);
      },
      complete: function complete(aaa) {
        // 加载完成
      }
    });
  });
};

/**
 * 小程序的promise没有finally方法，自己扩展下
 */
// Promise.prototype.finally = function (callback) {
//   var Promise = this.constructor;
//   return this.then(
//     function (value) {
//       Promise.resolve(callback()).then(
//         function () {
//           return value;
//         }
//       );
//     },
//     function (reason) {
//       Promise.resolve(callback()).then(
//         function () {
//           throw reason;
//         }
//       );
//     }
//   );
// }

module.exports = {
  init2: function init2(a, b) {
    API_BASE_URL = a;
    subDomain = b;
  },
  init: function init(b) {
    subDomain = b;
  },
  setMerchantId: function setMerchantId(mchid) {
    merchantId = mchid;
  },
  init3: function init3(_ref) {
    var _ref$apiBaseUrl = _ref.apiBaseUrl,
      apiBaseUrl = _ref$apiBaseUrl === void 0 ? API_BASE_URL : _ref$apiBaseUrl,
      subD = _ref.subDomain,
      req = _ref.request;
    // 某些需求需要定制化 request，需要保证传入自定义 reuqest 与默认 request 参数一致
    if (req) {
      request = req;
    }
    API_BASE_URL = apiBaseUrl;
    subDomain = subD;
  },
  request: request,
  queryMobileLocation: function queryMobileLocation() {
    var mobile = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request('/common/mobile-segment/location', false, 'get', {
      mobile: mobile
    });
  },
  nextMobileSegment: function nextMobileSegment(data) {
    return request('/common/mobile-segment/next', false, 'post', data);
  },
  queryMobileLocationV2: function queryMobileLocationV2() {
    var mobile = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/common/mobile-segment/location', false, 'get', {
      mobile: mobile
    });
  },
  nextMobileSegmentV2: function nextMobileSegmentV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/common/mobile-segment/next', false, 'post', data);
  },
  gpsDistance: function gpsDistance(data) {
    return request('/common/map/qq/distance', false, 'post', data);
  },
  commonIP: function commonIP(ip) {
    return request('/common/ip', false, 'get', {
      ip: ip
    });
  },
  commonIPV2: function commonIPV2() {
    var ip = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/common/ip', false, 'get', {
      ip: ip
    });
  },
  commonIPV3: function commonIPV3() {
    var ip = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/common/ip/v2', false, 'get', {
      ip: ip
    });
  },
  forexRate: function forexRate(fromCode, toCode) {
    return request(COMMON_BASE_URL + subDomain + '/forex/rate', false, 'get', {
      fromCode: fromCode,
      toCode: toCode
    });
  },
  queryConfigValue: function queryConfigValue(key) {
    return request(COMMON_BASE_URL + subDomain + '/config/value', false, 'get', {
      key: key
    });
  },
  queryConfigBatch: function queryConfigBatch(keys) {
    return request(COMMON_BASE_URL + subDomain + '/config/values', false, 'get', {
      keys: keys
    });
  },
  scoreRules: function scoreRules(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/send/rule', false, 'post', data);
  },
  scoreSignRules: function scoreSignRules() {
    return request(COMMON_BASE_URL + subDomain + '/score/sign/rules', false, 'get', {});
  },
  scoreSign: function scoreSign(token) {
    return request(COMMON_BASE_URL + subDomain + '/score/sign', false, 'post', {
      token: token
    });
  },
  scoreSignLogs: function scoreSignLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/sign/logs', false, 'post', data);
  },
  scoreTodaySignedInfo: function scoreTodaySignedInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/score/today-signed', false, 'get', {
      token: token
    });
  },
  scoreExchange: function scoreExchange(token, number) {
    return request(COMMON_BASE_URL + subDomain + '/score/exchange', false, 'post', {
      number: number,
      token: token
    });
  },
  scoreExchangeCash: function scoreExchangeCash(token, deductionScore) {
    return request(COMMON_BASE_URL + subDomain + '/score/exchange/cash', false, 'post', {
      deductionScore: deductionScore,
      token: token
    });
  },
  scoreLogs: function scoreLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/logs', false, 'post', data);
  },
  scoreDynamics: function scoreDynamics() {
    return request(COMMON_BASE_URL + subDomain + '/score/dynamics', false, 'get');
  },
  shareGroupGetScore: function shareGroupGetScore(code, referrer, encryptedData, iv) {
    return request(COMMON_BASE_URL + subDomain + '/score/share/wxa/group', false, 'post', {
      code: code,
      referrer: referrer,
      encryptedData: encryptedData,
      iv: iv
    });
  },
  scoreDeductionRules: function scoreDeductionRules() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/score/deduction/rules', false, 'get', {
      type: type
    });
  },
  scoreDailyFixedNum: function scoreDailyFixedNum(token) {
    return request(COMMON_BASE_URL + subDomain + '/score/dailyFixedNum', false, 'post', {
      token: token
    });
  },
  scoreRank: function scoreRank(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/rank', false, 'get', data);
  },
  scoreRankBydate: function scoreRankBydate(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/rankBydate', false, 'get', data);
  },
  scoreMyStatistics: function scoreMyStatistics(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/myStatistics', false, 'get', data);
  },
  expireScorestatistics: function expireScorestatistics(data) {
    return request(COMMON_BASE_URL + subDomain + '/score/expireScorestatistics', false, 'post', data);
  },
  scoreTaskList: function scoreTaskList(token) {
    return request(COMMON_BASE_URL + subDomain + '/score/taskList', false, 'get', {
      token: token
    });
  },
  scoreTaskSuccess: function scoreTaskSuccess(token, type) {
    return request(COMMON_BASE_URL + subDomain + '/score/taskSuccess', false, 'post', {
      token: token,
      type: type
    });
  },
  kanjiaSet: function kanjiaSet(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/set/v2', false, 'get', {
      goodsId: goodsId
    });
  },
  kanjiaJoin: function kanjiaJoin(token, kjid) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/join', false, 'post', {
      kjid: kjid,
      token: token
    });
  },
  kanjiaDetail: function kanjiaDetail(kjid, joiner) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/info', false, 'get', {
      kjid: kjid,
      joiner: joiner
    });
  },
  kanjiaHelp: function kanjiaHelp(token, kjid, joiner) {
    var remark = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/help', false, 'post', {
      kjid: kjid,
      joinerUser: joiner,
      token: token,
      remark: remark
    });
  },
  kanjiaClear: function kanjiaClear(token, kjid) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/clear', false, 'post', {
      kjid: kjid,
      token: token
    });
  },
  kanjiaMyJoinInfo: function kanjiaMyJoinInfo(token, kjid) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/my', false, 'get', {
      kjid: kjid,
      token: token
    });
  },
  kanjiaHelpDetail: function kanjiaHelpDetail(token, kjid, joiner) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/kanjia/myHelp', false, 'get', {
      kjid: kjid,
      joinerUser: joiner,
      token: token
    });
  },
  checkToken: function checkToken(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/check-token', false, 'get', {
      token: token
    });
  },
  checkReferrer: function checkReferrer(referrer) {
    return request('/user/check-referrer', true, 'get', {
      referrer: referrer
    });
  },
  addTempleMsgFormid: function addTempleMsgFormid(token, type, formId) {
    return request('/template-msg/wxa/formId', true, 'post', {
      token: token,
      type: type,
      formId: formId
    });
  },
  sendTempleMsg: function sendTempleMsg(data) {
    return request('/template-msg/put', true, 'post', data);
  },
  payVariableUrl: function payVariableUrl(url, data) {
    return request(url, true, 'post', data);
  },
  wxpay: function wxpay(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/wxapp', false, 'post', data);
  },
  wxpayH5: function wxpayH5(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/h5', false, 'post', data);
  },
  wxpayJsapi: function wxpayJsapi(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/jsapi', false, 'post', data);
  },
  wxpayQrcode: function wxpayQrcode(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/qrcode', false, 'post', data);
  },
  wxpayCode: function wxpayCode(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/paymentCode', false, 'post', data);
  },
  wxpayApp: function wxpayApp(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wx/app', false, 'post', data);
  },
  wxpayRequestMerchantTransfer: function wxpayRequestMerchantTransfer(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/requestMerchantTransfer', false, 'get', data);
  },
  wxpayFOMO: function wxpayFOMO(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/wxapp', false, 'post', data);
  },
  payNow: function payNow(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/payNow', false, 'post', data);
  },
  fomoCheckout: function fomoCheckout(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/fomo/checkout', false, 'post', data);
  },
  wxpayFWS: function wxpayFWS(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wxfws/wxapp', false, 'post', data);
  },
  ttpay: function ttpay(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/tt/microapp', false, 'post', data);
  },
  ttEcpay: function ttEcpay(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/tt/ecpay', false, 'post', data);
  },
  payQuery: function payQuery(token, outTradeId) {
    return request(COMMON_BASE_URL + subDomain + '/pay/query', false, 'get', {
      token: token,
      outTradeId: outTradeId
    });
  },
  wxpaySaobei: function wxpaySaobei(data) {
    return request('/pay/lcsw/wxapp', true, 'post', data);
  },
  wxpayWepayez: function wxpayWepayez(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wepayez/wxapp', false, 'post', data);
  },
  wxpayxpert: function wxpayxpert(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/payxpert/wxapp', false, 'post', data);
  },
  wxpayIPaynow: function wxpayIPaynow(data) {
    return request('/pay/ipaynow/wxapp', true, 'post', data);
  },
  ccvvPayWxapp: function ccvvPayWxapp(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/ccvv/wxapp', false, 'post', data);
  },
  wxpayAirwallex: function wxpayAirwallex(data) {
    return request('/pay/airwallex/wxapp', true, 'post', data);
  },
  wxSphGetpaymentparams: function wxSphGetpaymentparams(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/pay/wxsph/getpaymentparams', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  paypalCheckout: function paypalCheckout(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/paypal/checkout', false, 'post', data);
  },
  alipay: function alipay(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/semiAutomatic/payurl', false, 'post', data);
  },
  alipayMP: function alipayMP(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/mp', false, 'post', data);
  },
  alipayAPP: function alipayAPP(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/app', false, 'post', data);
  },
  alipayQrcode: function alipayQrcode(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/qrcode', false, 'post', data);
  },
  alipayQrcode2: function alipayQrcode2(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/paymentCode', false, 'post', data);
  },
  alipayH5: function alipayH5(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/h5', false, 'post', data);
  },
  alipayPC: function alipayPC(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/alipay/gate/pc', false, 'post', data);
  },
  kasipayH5: function kasipayH5(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/kasipay/h5', false, 'post', data);
  },
  hmpayJsapi: function hmpayJsapi(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/sandpay/hmpay/jsapi', false, 'post', data);
  },
  login_wx: function login_wx(code) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login', false, 'post', {
      code: code,
      type: 2
    });
  },
  loginWxV2: function loginWxV2(code, appid) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/v2', false, 'post', {
      code: code,
      appid: appid
    });
  },
  login_tt: function login_tt(code) {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/login', false, 'post', {
      code: code
    });
  },
  login_q: function login_q(code) {
    return request(COMMON_BASE_URL + subDomain + '/user/q/login', false, 'post', {
      code: code,
      type: 2
    });
  },
  loginWxaMobile: function loginWxaMobile(code, encryptedData, iv) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile', false, 'post', {
      code: code,
      encryptedData: encryptedData,
      iv: iv
    });
  },
  loginWxaMobileV2: function loginWxaMobileV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile', false, 'post', data);
  },
  loginWxaMobileV3: function loginWxaMobileV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/login/mobile/v2', false, 'post', data);
  },
  fetchWxaMobile: function fetchWxaMobile(code) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/getMobile', false, 'get', {
      code: code
    });
  },
  login_username: function login_username(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/username/login', false, 'post', data);
  },
  bindUsername: function bindUsername(token, username) {
    var pwd = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/username/bindUsername', false, 'post', {
      token: token,
      username: username,
      pwd: pwd
    });
  },
  login_mobile: function login_mobile(mobile, pwd) {
    var deviceId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var deviceName = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/m/login', false, 'post', {
      mobile: mobile,
      pwd: pwd,
      deviceId: deviceId,
      deviceName: deviceName
    });
  },
  loginMobileV2: function loginMobileV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/m/login', false, 'post', data);
  },
  loginMobileSmsCode: function loginMobileSmsCode(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/m/loginMobile', false, 'post', data);
  },
  resetPwdUseMobileCode: function resetPwdUseMobileCode(mobile, pwd, code) {
    return request(COMMON_BASE_URL + subDomain + '/user/m/reset-pwd', false, 'post', {
      mobile: mobile,
      pwd: pwd,
      code: code
    });
  },
  resetPwdUseEmailCode: function resetPwdUseEmailCode(email, pwd, code) {
    return request(COMMON_BASE_URL + subDomain + '/user/email/reset-pwd', false, 'post', {
      email: email,
      pwd: pwd,
      code: code
    });
  },
  wxmpAuth: function wxmpAuth(data) {
    return request('/user/wxmp/auth', true, 'post', data);
  },
  wxmpLogin: function wxmpLogin(data) {
    return request('/user/wxmp/login', true, 'post', data);
  },
  register_complex: function register_complex(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/register/complex', false, 'post', data);
  },
  register_tt: function register_tt(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/register', false, 'post', data);
  },
  registerQ: function registerQ(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/q/register', false, 'post', data);
  },
  qqAuthorize: function qqAuthorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/q/authorize', false, 'post', data);
  },
  qqQrcode: function qqQrcode(content) {
    return request(COMMON_BASE_URL + subDomain + '/user/q/qrcode', false, 'post', {
      content: content
    });
  },
  register_simple: function register_simple(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/register/simple', false, 'post', data);
  },
  authorize: function authorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/authorize', false, 'post', data);
  },
  ttAuthorize: function ttAuthorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/authorize', false, 'post', data);
  },
  register_username: function register_username(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/username/register', false, 'post', data);
  },
  register_mobile: function register_mobile(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/m/register', false, 'post', data);
  },
  bannerTypes: function bannerTypes() {
    return request(COMMON_BASE_URL + subDomain + '/banner/types', false, 'get');
  },
  banners: function banners(data) {
    return request(COMMON_BASE_URL + subDomain + '/banner/list', false, 'get', data);
  },
  goodsCategory: function goodsCategory() {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/all', false, 'get');
  },
  goodsCategoryV2: function goodsCategoryV2() {
    var shopId = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/all', false, 'get', {
      shopId: shopId
    });
  },
  goodsCategoryDetail: function goodsCategoryDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/info', false, 'get', {
      id: id
    });
  },
  goodsCategoryDetailV2: function goodsCategoryDetailV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/category/info', false, 'get', data);
  },
  goods: function goods(data) {
    if (!data) {
      data = {};
    }
    var shopIds = wx.getStorageSync('shopIds');
    if (shopIds) {
      data.shopId = shopIds;
    }
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/list', false, 'post', data);
  },
  goodsv2: function goodsv2(data) {
    if (!data) {
      data = {};
    }
    var shopIds = wx.getStorageSync('shopIds');
    if (shopIds) {
      data.shopId = shopIds;
    }
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/list/v2', false, 'post', data);
  },
  goodsDetail: function goodsDetail(id) {
    var token = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/detail', false, 'get', {
      id: id,
      token: token
    });
  },
  goodsDetailV2: function goodsDetailV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/detail', false, 'get', data);
  },
  goodsLimitations: function goodsLimitations(goodsId) {
    var priceId = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/limitation', false, 'get', {
      goodsId: goodsId,
      priceId: priceId
    });
  },
  goodsLimitationsV2: function goodsLimitationsV2(goodsId) {
    var propertyChildIds = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/limitation', false, 'get', {
      goodsId: goodsId,
      propertyChildIds: propertyChildIds
    });
  },
  goodsAddition: function goodsAddition(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/goodsAddition', false, 'get', {
      goodsId: goodsId
    });
  },
  goodsShopStores: function goodsShopStores(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/goodsShopStores', false, 'get', {
      goodsId: goodsId
    });
  },
  goodsVideoEpisodesList: function goodsVideoEpisodesList(goodsId) {
    var token = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/goodsVideoEpisodes/list', false, 'get', {
      goodsId: goodsId,
      token: token
    });
  },
  goodsVideoEpisodesBuy: function goodsVideoEpisodesBuy(goodsId, number, token) {
    return request(COMMON_BASE_URL + subDomain + '/goodsVideoEpisodes/buy', false, 'post', {
      goodsId: goodsId,
      number: number,
      token: token
    });
  },
  goodsStatistics: function goodsStatistics(data) {
    return request('/shop/goods/statistics/days', true, 'post', data);
  },
  goodsUseless: function goodsUseless(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/useful', false, 'post', data);
  },
  pushNewGoods: function pushNewGoods(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/putOrUpdate', false, 'post', data);
  },
  mygoods: function mygoods(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/mygoods', false, 'post', data);
  },
  deleteMyGoods: function deleteMyGoods(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/del', false, 'post', {
      token: token,
      id: id
    });
  },
  goodsPrice: function goodsPrice(goodsId, propertyChildIds) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price', false, 'post', {
      goodsId: goodsId,
      propertyChildIds: propertyChildIds
    });
  },
  goodsPriceV2: function goodsPriceV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price', false, 'post', data);
  },
  goodsPriceDaily: function goodsPriceDaily(goodsId) {
    var priceId = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price/day', false, 'get', {
      goodsId: goodsId,
      priceId: priceId
    });
  },
  goodsPriceFreight: function goodsPriceFreight(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/price/freight', false, 'get', data);
  },
  goodsPriceMultilevels: function goodsPriceMultilevels(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/priceMultilevels', false, 'get', data);
  },
  goodsRebate: function goodsRebate(token, goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/rebate/v2', false, 'get', {
      token: token,
      goodsId: goodsId
    });
  },
  goodsReputation: function goodsReputation(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/reputation', false, 'post', data);
  },
  goodsReputationV2: function goodsReputationV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/reputation/v2', false, 'post', data);
  },
  myBuyGoodsHis: function myBuyGoodsHis(data) {
    return request('/shop/goods/his/list', true, 'post', data);
  },
  myBuyGoodsHisDelete: function myBuyGoodsHisDelete(token) {
    var id = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var goodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request('/shop/goods/his/delete', true, 'post', {
      token: token,
      id: id,
      goodsId: goodsId
    });
  },
  myBuyGoodsHisV2: function myBuyGoodsHisV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/his/list', false, 'post', data);
  },
  myBuyGoodsHisDeleteV2: function myBuyGoodsHisDeleteV2(token) {
    var id = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var goodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/his/delete', false, 'post', {
      token: token,
      id: id,
      goodsId: goodsId
    });
  },
  goodsFavList: function goodsFavList(data) {
    return request('/shop/goods/fav/list', true, 'post', data);
  },
  goodsFavListV2: function goodsFavListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/list/v2', false, 'post', data);
  },
  goodsFavPut: function goodsFavPut(token, goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/add', false, 'post', {
      token: token,
      goodsId: goodsId
    });
  },
  goodsFavAdd: function goodsFavAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/add', false, 'post', data);
  },
  goodsFavCheck: function goodsFavCheck(token, goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/check', false, 'get', {
      token: token,
      goodsId: goodsId
    });
  },
  goodsFavCheckV2: function goodsFavCheckV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/check', false, 'get', data);
  },
  goodsFavDelete: function goodsFavDelete(token) {
    var id = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var goodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/delete', false, 'post', {
      token: token,
      id: id,
      goodsId: goodsId
    });
  },
  goodsFavDeleteV2: function goodsFavDeleteV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/fav/delete', false, 'post', data);
  },
  goodsSeckillGrab: function goodsSeckillGrab(token, goodsId, seconds) {
    return request(COMMON_BASE_URL + subDomain + '/goods/seckill/grab', false, 'post', {
      token: token,
      goodsId: goodsId,
      seconds: seconds
    });
  },
  coupons: function coupons(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/coupons', false, 'get', data);
  },
  couponDetail: function couponDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/detail', false, 'get', {
      id: id
    });
  },
  couponStatistics: function couponStatistics(token) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/statistics', false, 'get', {
      token: token
    });
  },
  myCoupons: function myCoupons(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/my', false, 'get', data);
  },
  mergeCouponsRules: function mergeCouponsRules() {
    return request(COMMON_BASE_URL + subDomain + '/discounts/merge/list', false, 'get');
  },
  mergeCoupons: function mergeCoupons(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/merge', false, 'post', data);
  },
  fetchCoupons: function fetchCoupons(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/fetch', false, 'post', data);
  },
  sendCoupons: function sendCoupons(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/send', false, 'post', data);
  },
  exchangeCoupons: function exchangeCoupons(token, number, pwd) {
    var extJsonStr = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/discounts/exchange', false, 'post', {
      token: token,
      number: number,
      pwd: pwd,
      extJsonStr: extJsonStr
    });
  },
  couponsShareOpen: function couponsShareOpen(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/open', false, 'post', {
      token: token,
      id: id
    });
  },
  couponsShareClose: function couponsShareClose(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/close', false, 'post', {
      token: token,
      id: id
    });
  },
  couponsShareFetch: function couponsShareFetch(token, id, shareToken) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/share/fetch', false, 'post', {
      token: token,
      id: id,
      shareToken: shareToken
    });
  },
  couponsHX: function couponsHX(data) {
    return request(COMMON_BASE_URL + subDomain + '/discounts/hx', false, 'post', data);
  },
  noticeList: function noticeList(data) {
    return request(COMMON_BASE_URL + subDomain + '/notice/list', false, 'post', data);
  },
  noticeLastOne: function noticeLastOne() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/notice/last-one', false, 'get', {
      type: type
    });
  },
  noticeDetail: function noticeDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/notice/detail', false, 'get', {
      id: id
    });
  },
  addAddress: function addAddress(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/add', false, 'post', data);
  },
  updateAddress: function updateAddress(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/update', false, 'post', data);
  },
  deleteAddress: function deleteAddress(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/delete', false, 'post', {
      id: id,
      token: token
    });
  },
  queryAddress: function queryAddress(token) {
    return request('/user/shipping-address/list', true, 'get', {
      token: token
    });
  },
  queryAddressV2: function queryAddressV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/list/v2', false, 'post', data);
  },
  defaultAddress: function defaultAddress(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/default/v2', false, 'get', {
      token: token
    });
  },
  addressDetail: function addressDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/user/shipping-address/detail/v2', false, 'get', {
      id: id,
      token: token
    });
  },
  pingtuanSet: function pingtuanSet(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/set', false, 'get', {
      goodsId: goodsId
    });
  },
  pingtuanSets: function pingtuanSets(goodsIdArray) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/sets', false, 'get', {
      goodsId: goodsIdArray.join()
    });
  },
  goodsDefaultPingtuan: function goodsDefaultPingtuan(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/default', false, 'get', {
      goodsId: goodsId
    });
  },
  pingtuanMultilevel: function pingtuanMultilevel(goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/pingtuanMultilevel', true, 'get', {
      goodsId: goodsId
    });
  },
  pingtuanOpen: function pingtuanOpen(token, goodsId) {
    var extJsonStr = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/open', false, 'post', {
      goodsId: goodsId,
      token: token,
      extJsonStr: extJsonStr
    });
  },
  pingtuanTuanInfo: function pingtuanTuanInfo(tuanId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/tuanInfo', false, 'get', {
      tuanId: tuanId
    });
  },
  pingtuanList: function pingtuanList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/list/v2', false, 'post', data);
  },
  pingtuanJoinUsers: function pingtuanJoinUsers(tuanId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/joiner', false, 'get', {
      tuanId: tuanId
    });
  },
  pingtuanMyJoined: function pingtuanMyJoined(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/pingtuan/my-join-list', false, 'post', data);
  },
  friendlyPartnerList: function friendlyPartnerList() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request('/friendly-partner/list', true, 'post', {
      type: type
    });
  },
  friendlyPartnerListV2: function friendlyPartnerListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/friendly-partner/list', false, 'post', data);
  },
  friendList: function friendList(data) {
    return request('/user/friend/list', true, 'post', data);
  },
  addFriend: function addFriend(token, uid) {
    return request('/user/friend/add', true, 'post', {
      token: token,
      uid: uid
    });
  },
  deleteFriend: function deleteFriend(token, uid) {
    return request('/user/friend/delete', true, 'post', {
      token: token,
      uid: uid
    });
  },
  friendUserDetail: function friendUserDetail(token, uid) {
    return request('/user/friend/detail', true, 'get', {
      token: token,
      uid: uid
    });
  },
  userImList: function userImList(data) {
    return request(COMMON_BASE_URL + subDomain + '/userIm/list', false, 'post', data);
  },
  userImSendmessage: function userImSendmessage(token, uid, content) {
    return request(COMMON_BASE_URL + subDomain + '/userIm/sendmessage', false, 'post', {
      token: token,
      uid: uid,
      content: content
    });
  },
  userImEmpty: function userImEmpty(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/userIm/empty', false, 'post', {
      token: token,
      uid: uid
    });
  },
  videoDetail: function videoDetail(videoId) {
    return request(COMMON_BASE_URL + subDomain + '/media/video/detail', false, 'get', {
      videoId: videoId
    });
  },
  bindMobileWxa: function bindMobileWxa(token, encryptedData, iv) {
    var pwd = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile', false, 'post', {
      token: token,
      encryptedData: encryptedData,
      iv: iv,
      pwd: pwd
    });
  },
  bindMobileWxapp: function bindMobileWxapp(token, code, encryptedData, iv) {
    var pwd = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile', false, 'post', {
      token: token,
      code: code,
      encryptedData: encryptedData,
      iv: iv,
      pwd: pwd
    });
  },
  bindMobileWxappV2: function bindMobileWxappV2(token, code) {
    var pwd = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindMobile/v2', false, 'post', {
      token: token,
      code: code,
      pwd: pwd
    });
  },
  bindMobileTta: function bindMobileTta(token, encryptedData, iv) {
    var pwd = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/bindMobile', false, 'post', {
      token: token,
      encryptedData: encryptedData,
      iv: iv,
      pwd: pwd
    });
  },
  bindMobileSms: function bindMobileSms(token, mobile, code) {
    var pwd = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/m/bind-mobile', false, 'post', {
      token: token,
      mobile: mobile,
      code: code,
      pwd: pwd
    });
  },
  userDetail: function userDetail(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/detail', false, 'get', {
      token: token
    });
  },
  randomNick: function randomNick() {
    var len = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/randomNick', false, 'get', {
      len: len
    });
  },
  userDetailSpreadUser: function userDetailSpreadUser(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/user/detail/spreadUser', false, 'get', {
      token: token,
      uid: uid
    });
  },
  userWxinfo: function userWxinfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxinfo', false, 'get', {
      token: token
    });
  },
  userAliappInfo: function userAliappInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliappInfo', false, 'get', {
      token: token
    });
  },
  userAmount: function userAmount(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/amount', false, 'get', {
      token: token
    });
  },
  userAmountV2: function userAmountV2(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/amount', false, 'get', {
      token: token
    });
  },
  orderCreate: function orderCreate(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/create', false, 'post', data);
  },
  orderList: function orderList(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/list', false, 'post', data);
  },
  orderDetail: function orderDetail(token, id) {
    var hxNumber = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var peisongOrderId = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/order/detail', false, 'get', {
      id: id,
      token: token,
      hxNumber: hxNumber,
      peisongOrderId: peisongOrderId
    });
  },
  orderMtLocation: function orderMtLocation(id) {
    return request(COMMON_BASE_URL + subDomain + '/order/mtlocation', false, 'get', {
      id: id
    });
  },
  orderDelivery: function orderDelivery(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/delivery', false, 'post', {
      orderId: orderId,
      token: token
    });
  },
  orderReputation: function orderReputation(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation', false, 'post', data);
  },
  orderReputationList: function orderReputationList(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/listReputation', false, 'post', data);
  },
  orderReputationDelete: function orderReputationDelete(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation/delete', false, 'post', data);
  },
  orderReputationModify: function orderReputationModify(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/reputation/modify', false, 'post', data);
  },
  orderClose: function orderClose(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/close', false, 'post', {
      orderId: orderId,
      token: token
    });
  },
  orderCloseV2: function orderCloseV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/close', false, 'post', data);
  },
  orderDelete: function orderDelete(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/delete', false, 'post', {
      orderId: orderId,
      token: token
    });
  },
  orderPay: function orderPay(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/pay', false, 'post', {
      orderId: orderId,
      token: token
    });
  },
  orderPayV2: function orderPayV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/pay', false, 'post', data);
  },
  jdjlOrderPay: function jdjlOrderPay(token, _token) {
    var couponId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request('/jdjl/payOrder', true, 'post', {
      _token: _token,
      token: token,
      couponId: couponId
    });
  },
  orderHX: function orderHX(hxNumber) {
    return request(COMMON_BASE_URL + subDomain + '/order/hx', false, 'post', {
      hxNumber: hxNumber
    });
  },
  orderHXV2: function orderHXV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/hx', false, 'post', data);
  },
  orderHXV3: function orderHXV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/hx/v2', false, 'post', data);
  },
  orderSet: function orderSet() {
    return request(COMMON_BASE_URL + subDomain + '/order/set', false, 'get');
  },
  orderRefunds: function orderRefunds(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/refund', false, 'get', {
      token: token,
      orderId: orderId
    });
  },
  withDrawApply: function withDrawApply(token, money) {
    return request('/user/withDraw/apply', true, 'post', {
      money: money,
      token: token
    });
  },
  withDrawApplyV2: function withDrawApplyV2(data) {
    return request('/user/withDraw/apply', true, 'post', data);
  },
  withDrawDetail: function withDrawDetail(token, id) {
    return request('/user/withDraw/detail', true, 'get', {
      token: token,
      id: id
    });
  },
  withDrawLogs: function withDrawLogs(data) {
    return request('/user/withDraw/list', true, 'post', data);
  },
  withDrawSetting: function withDrawSetting() {
    return request('/user/withDraw/setting', true, 'get');
  },
  withDrawApplyV3: function withDrawApplyV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/apply', true, 'post', data);
  },
  withDrawDetailV2: function withDrawDetailV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/detail', true, 'get', data);
  },
  withDrawLogsV2: function withDrawLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/list', true, 'post', data);
  },
  withDrawSettingV2: function withDrawSettingV2() {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/setting', true, 'get');
  },
  wxpayRequestMerchantTransferV2: function wxpayRequestMerchantTransferV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/withdrawal/requestMerchantTransfer', true, 'get', data);
  },
  province: function province() {
    return request('/common/region/v2/province', false, 'get');
  },
  city: function city() {
    return request('/common/region/v2/city', false, 'get');
  },
  districts: function districts() {
    return request('/common/region/v2/districts', false, 'get');
  },
  streets: function streets() {
    return request('/common/region/v2/streets', false, 'get');
  },
  nextRegion: function nextRegion(pid) {
    return request('/common/region/v2/child', false, 'get', {
      pid: pid
    });
  },
  regionInfo: function regionInfo(id) {
    return request('/common/region/v2/info', false, 'get', {
      id: id
    });
  },
  regionInfoBatch: function regionInfoBatch(ids) {
    return request('/common/region/v2/infoBatch', false, 'get', {
      ids: ids
    });
  },
  regionSearch: function regionSearch(data) {
    return request('/common/region/v2/search', false, 'post', data);
  },
  provinceV2: function provinceV2() {
    return request(COMMON_BASE_URL + subDomain + '/region/province', false, 'get');
  },
  cityV2: function cityV2() {
    return request(COMMON_BASE_URL + subDomain + '/region/city', false, 'get');
  },
  districtsV2: function districtsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/region/districts', false, 'post', data);
  },
  streetsV2: function streetsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/region/streets', false, 'post', data);
  },
  nextRegionV2: function nextRegionV2(pid) {
    return request(COMMON_BASE_URL + subDomain + '/region/child', false, 'get', {
      pid: pid
    });
  },
  regionInfoV2: function regionInfoV2(id) {
    return request(COMMON_BASE_URL + subDomain + '/region/info', false, 'get', {
      id: id
    });
  },
  regionInfoBatchV2: function regionInfoBatchV2(ids) {
    return request(COMMON_BASE_URL + subDomain + '/region/infoBatch', false, 'get', {
      ids: ids
    });
  },
  regionSearchV2: function regionSearchV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/region/search', false, 'post', data);
  },
  regionAnalysis: function regionAnalysis(address) {
    return request(COMMON_BASE_URL + subDomain + '/region/analysis', false, 'post', {
      address: address
    });
  },
  cashLogs: function cashLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog', false, 'post', data);
  },
  cashLogsV2: function cashLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog/v2', false, 'post', data);
  },
  cashLogsV3: function cashLogsV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/cashLog/v2', false, 'post', data);
  },
  statisticsComingOut: function statisticsComingOut(data) {
    return request('/user/statisticsComingOut', true, 'post', data);
  },
  statisticsComingOutV2: function statisticsComingOutV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/statisticsComingOut', false, 'post', data);
  },
  payLogs: function payLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/payLogs', false, 'post', data);
  },
  rechargeSendRules: function rechargeSendRules() {
    return request(COMMON_BASE_URL + subDomain + '/user/recharge/send/rule', false, 'get');
  },
  payBillDiscounts: function payBillDiscounts() {
    return request(COMMON_BASE_URL + subDomain + '/payBill/discounts', false, 'get');
  },
  payBill: function payBill(token, money) {
    var pwd = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/payBill/pay', false, 'post', {
      token: token,
      money: money,
      pwd: pwd
    });
  },
  payBillV2: function payBillV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/payBill/pay', false, 'post', data);
  },
  vipLevel: function vipLevel() {
    return request('/config/vipLevel', true, 'get');
  },
  fxApply: function fxApply(token, name, mobile) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply', false, 'post', {
      token: token,
      name: name,
      mobile: mobile
    });
  },
  fxApplyV2: function fxApplyV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/v2', false, 'post', data);
  },
  fxSetting: function fxSetting() {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/setting', false, 'get');
  },
  fxBuy: function fxBuy(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/buy', false, 'post', {
      token: token
    });
  },
  fxApplyProgress: function fxApplyProgress(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/progress', false, 'get', {
      token: token
    });
  },
  fxApplyProgressV2: function fxApplyProgressV2(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/apply/progress/v2', false, 'get', {
      token: token
    });
  },
  fxMembers: function fxMembers(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/members', false, 'post', data);
  },
  fxCommisionLog: function fxCommisionLog(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/commision/log', false, 'post', data);
  },
  fxCommisionFreezeAmount: function fxCommisionFreezeAmount(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/commission/freeze', false, 'get', {
      token: token
    });
  },
  fxSaleroomRankTotal: function fxSaleroomRankTotal(page, pageSize) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/total', false, 'get', {
      page: page,
      pageSize: pageSize
    });
  },
  fxSaleroomRankTotalTeam: function fxSaleroomRankTotalTeam(page, pageSize) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/team/total', false, 'get', {
      page: page,
      pageSize: pageSize
    });
  },
  fxSaleroomRankDaily: function fxSaleroomRankDaily(page, pageSize, day) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/sale-room-rank/daily', false, 'get', {
      page: page,
      pageSize: pageSize,
      day: day
    });
  },
  fxStatisticsDays: function fxStatisticsDays(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/statistics/days', false, 'get', data);
  },
  fxUpgrade: function fxUpgrade(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/upgrade', false, 'post', {
      token: token
    });
  },
  fxMembersStatistics: function fxMembersStatistics(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/members/statistics', false, 'get', {
      token: token
    });
  },
  fxMyCommisionStatistics: function fxMyCommisionStatistics(token, days) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/my/commision', false, 'get', {
      token: token,
      days: days
    });
  },
  fxGoods: function fxGoods(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/goods', false, 'post', data);
  },
  fxTeamReport: function fxTeamReport(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/team/report', false, 'post', data);
  },
  fxCities: function fxCities(token) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/city/list', false, 'get', {
      token: token
    });
  },
  fxCityReport: function fxCityReport(data) {
    return request(COMMON_BASE_URL + subDomain + '/saleDistribution/city/report', false, 'post', data);
  },
  goodsSellNumberStatistics: function goodsSellNumberStatistics(page, pageSize) {
    var goodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/site/goods/statistics', false, 'get', {
      page: page,
      pageSize: pageSize,
      goodsId: goodsId
    });
  },
  wxaQrcode: function wxaQrcode(data) {
    return request('https://oss.apifm.com/' + subDomain + '/qrcode/wxa/unlimit', true, 'post', data);
  },
  ttaQrcode: function ttaQrcode(paramsJson, expireHours) {
    return request(COMMON_BASE_URL + subDomain + '/user/tt/miniapp/qrcode', false, 'post', {
      content: JSON.stringify(paramsJson),
      expireHours: expireHours
    });
  },
  commonQrcode: function commonQrcode(data) {
    return request('https://oss.apifm.com/' + subDomain + '/qrcode/content', true, 'post', data);
  },
  uploadFile: function uploadFile(token, tempFilePath) {
    var expireHours = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var uploadUrl = API_BASE_URL + '/' + subDomain + '/dfs/upload/file';
    return new Promise(function (resolve, reject) {
      wx.uploadFile({
        url: uploadUrl,
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          'token': token,
          expireHours: expireHours
        },
        success: function success(res) {
          resolve(JSON.parse(res.data));
        },
        fail: function fail(error) {
          reject(error);
        },
        complete: function complete(aaa) {
          // 加载完成
        }
      });
    });
  },
  uploadFileV2: function uploadFileV2(token, tempFilePath) {
    var expireHours = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return new Promise(function (resolve, reject) {
      wx.uploadFile({
        url: 'https://oss.apifm.com/upload2',
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          token: token,
          subDomain: subDomain,
          expireHours: expireHours
        },
        success: function success(res) {
          resolve(JSON.parse(res.data));
        },
        fail: function fail(error) {
          reject(error);
        },
        complete: function complete(aaa) {
          // 加载完成
        }
      });
    });
  },
  uploadFileV22: function uploadFileV22(token, tempFilePath) {
    var expireHours = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return new Promise(function (resolve, reject) {
      tt.uploadFile({
        url: 'https://dfs.apifm.com/upload2',
        filePath: tempFilePath,
        name: 'upfile',
        formData: {
          token: token,
          subDomain: subDomain,
          expireHours: expireHours
        },
        success: function success(res) {
          resolve(JSON.parse(res.data));
        },
        fail: function fail(error) {
          reject(error);
        },
        complete: function complete(aaa) {
          // 加载完成
        }
      });
    });
  },
  uploadFileV3: function uploadFileV3(data) {
    var uploadUrl = 'https://oss.apifm.com/upload2';
    if (data.apiUrl) {
      uploadUrl = data.apiUrl;
    }
    delete data.apiUrl;
    var tempFilePath = data.tempFilePath;
    delete data.tempFilePath;
    data.subDomain = subDomain;
    return new Promise(function (resolve, reject) {
      wx.uploadFile({
        url: uploadUrl,
        filePath: tempFilePath,
        name: 'upfile',
        formData: data,
        success: function success(res) {
          resolve(JSON.parse(res.data));
        },
        fail: function fail(error) {
          reject(error);
        },
        complete: function complete(aaa) {
          // 加载完成
        }
      });
    });
  },
  uploadFileFromUrl: function uploadFileFromUrl() {
    var remoteFileUrl = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var ext = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request('/dfs/upload/url', true, 'post', {
      remoteFileUrl: remoteFileUrl,
      ext: ext
    });
  },
  uploadFileFromUrlV2: function uploadFileFromUrlV2(data) {
    var _data = Object.assign(data, {
      subDomain: subDomain
    });
    return request('https://oss.apifm.com/uploadByUrl', false, 'post', _data);
  },
  uploadFileFromUrlV22: function uploadFileFromUrlV22(data) {
    var _data = Object.assign(data, {
      subDomain: subDomain
    });
    return request('https://dfs.apifm.com/uploadByUrl', false, 'post', _data);
  },
  uploadFileList: function uploadFileList() {
    var path = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request('/dfs/upload/list', true, 'post', {
      path: path
    });
  },
  uploadFileListV2: function uploadFileListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/dfs/upload/list/v2', false, 'post', data);
  },
  galleryList: function galleryList(data) {
    return request(COMMON_BASE_URL + subDomain + '/dfs/gallery', false, 'post', data);
  },
  refundApply: function refundApply(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/apply', false, 'post', data);
  },
  refundApplyDetail: function refundApplyDetail(token, orderId) {
    var orderGoodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/info', false, 'get', {
      token: token,
      orderId: orderId,
      orderGoodsId: orderGoodsId
    });
  },
  refundApplyCancel: function refundApplyCancel(token, orderId) {
    var orderGoodsId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/cancel', false, 'post', {
      token: token,
      orderId: orderId,
      orderGoodsId: orderGoodsId
    });
  },
  refundApplySetBackLogistics: function refundApplySetBackLogistics(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/refundApply/setBackLogistics', false, 'post', data);
  },
  cmsCategories: function cmsCategories() {
    return request(COMMON_BASE_URL + subDomain + '/cms/category/list', false, 'get', {});
  },
  cmsCategoryDetail: function cmsCategoryDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/cms/category/info', false, 'get', {
      id: id
    });
  },
  cmsArticles: function cmsArticles(data) {
    return request('/cms/news/list', true, 'post', data);
  },
  cmsArticlesV2: function cmsArticlesV2(data) {
    return request('/cms/news/list/v2', true, 'post', data);
  },
  cmsArticlesV3: function cmsArticlesV3(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/list/v2', true, 'post', data);
  },
  cmsArticleUsefulLogs: function cmsArticleUsefulLogs(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/useful/logs', false, 'post', data);
  },
  cmsArticleDetail: function cmsArticleDetail(id) {
    return request('/cms/news/detail', true, 'get', {
      id: id
    });
  },
  cmsArticleDetailV2: function cmsArticleDetailV2(id) {
    var token = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request('/cms/news/detail/v2', true, 'get', {
      id: id,
      token: token
    });
  },
  cmsArticleDetailV3: function cmsArticleDetailV3(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/detail/v2', true, 'get', data);
  },
  cmsArticlePreNext: function cmsArticlePreNext(id) {
    return request('/cms/news/preNext', true, 'get', {
      id: id
    });
  },
  cmsArticlePreNextV2: function cmsArticlePreNextV2(id) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/preNext', true, 'get', {
      id: id
    });
  },
  cmsArticleCreate: function cmsArticleCreate(data) {
    return request('/cms/news/put', true, 'post', data);
  },
  cmsArticleCreateV2: function cmsArticleCreateV2(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/put', true, 'post', data);
  },
  cmsArticleDelete: function cmsArticleDelete(token, id) {
    return request('/cms/news/del', true, 'post', {
      token: token,
      id: id
    });
  },
  cmsArticleDeleteV2: function cmsArticleDeleteV2(token, id) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/del', true, 'post', {
      token: token,
      id: id
    });
  },
  cmsArticleUseless: function cmsArticleUseless(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/useful', false, 'post', data);
  },
  cmsArticleModifyExtNumber: function cmsArticleModifyExtNumber(data) {
    return request('/cms/news/modifyExtNumber', true, 'post', data);
  },
  cmsArticleModifyExtNumberV2: function cmsArticleModifyExtNumberV2(data) {
    return request(CMS_BASE_URL + merchantId + '/cms/news/modifyExtNumber', true, 'post', data);
  },
  newsOwnerUserViewStatistics: function newsOwnerUserViewStatistics(data) {
    return request('/newsOwnerUserViewStatistics/list', true, 'post', data);
  },
  cmsPage: function cmsPage(key) {
    return request(COMMON_BASE_URL + subDomain + '/cms/page/info/v2', true, 'get', {
      key: key
    });
  },
  cmsTags: function cmsTags() {
    return request('/cms/tags/list', true, 'get', {});
  },
  cmsTagsV2: function cmsTagsV2(data) {
    return request(CMS_BASE_URL + merchantId + '/newsTag/list', true, 'post', data);
  },
  cmsNewsSignUsers: function cmsNewsSignUsers(data) {
    return request('/newsSign/signUsers', true, 'post', data);
  },
  cmsNewsSignOnline: function cmsNewsSignOnline(data) {
    return request('/newsSign/signOnline', true, 'post', data);
  },
  cmsNewsSignOffline: function cmsNewsSignOffline(data) {
    return request('/newsSign/signOffline', true, 'post', data);
  },
  cmsNewsSignCheck: function cmsNewsSignCheck(token, newsId) {
    return request('/newsSign/check', true, 'get', {
      token: token,
      newsId: newsId
    });
  },
  invoiceList: function invoiceList(data) {
    return request(COMMON_BASE_URL + subDomain + '/invoice/list', false, 'post', data);
  },
  invoiceApply: function invoiceApply(data) {
    return request(COMMON_BASE_URL + subDomain + '/invoice/apply', false, 'post', data);
  },
  invoiceDetail: function invoiceDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/invoice/info', false, 'get', {
      token: token,
      id: id
    });
  },
  depositList: function depositList(data) {
    return request('/deposit/list', true, 'post', data);
  },
  payDeposit: function payDeposit(data) {
    return request('/deposit/pay', true, 'post', data);
  },
  depositInfo: function depositInfo(token, id) {
    return request('/deposit/info', true, 'get', {
      token: token,
      id: id
    });
  },
  depositBackApply: function depositBackApply(token, id) {
    return request('/deposit/back/apply', true, 'post', {
      token: token,
      id: id
    });
  },
  depositListV2: function depositListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/deposit/list', false, 'post', data);
  },
  payDepositV2: function payDepositV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/deposit/pay', false, 'post', data);
  },
  payStatusDepositV2: function payStatusDepositV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/deposit/payStatus', false, 'post', data);
  },
  depositInfoV2: function depositInfoV2(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/deposit/info', false, 'get', {
      token: token,
      id: id
    });
  },
  depositBackApplyV2: function depositBackApplyV2(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/deposit/back/apply', false, 'post', {
      token: token,
      id: id
    });
  },
  shopAreaCities: function shopAreaCities() {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/cities', false, 'get');
  },
  shopAreaList: function shopAreaList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/list', false, 'post', data);
  },
  shopAreaDetail: function shopAreaDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/shopArea/detail', false, 'get', {
      id: id
    });
  },
  fetchShopsCities: function fetchShopsCities() {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/cities', false, 'get');
  },
  fetchShops: function fetchShops(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/list', false, 'post', data);
  },
  fetchShopsV2: function fetchShopsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/list/v2', false, 'post', data);
  },
  fetchMyShops: function fetchMyShops(token) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/my', false, 'get', {
      token: token
    });
  },
  shopSubdetail: function shopSubdetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/detail/v2', false, 'get', {
      id: id
    });
  },
  shopSubApply: function shopSubApply(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/apply', false, 'post', data);
  },
  pickPoints: function pickPoints(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/pickPoints', false, 'post', data);
  },
  shopReputationList: function shopReputationList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/listReputation', false, 'post', data);
  },
  shopPicList: function shopPicList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/shopPics', false, 'post', data);
  },
  shopPicAdd: function shopPicAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/addShopPic', false, 'post', data);
  },
  shopPicDelete: function shopPicDelete(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/subshop/delShopPic', false, 'post', data);
  },
  shopFavPut: function shopFavPut(token, shopId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/add', false, 'post', {
      token: token,
      shopId: shopId
    });
  },
  shopFavCheck: function shopFavCheck(token, shopId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/check', false, 'get', {
      token: token,
      shopId: shopId
    });
  },
  shopFavList: function shopFavList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/list', false, 'post', data);
  },
  shopFavDelete: function shopFavDelete(token, shopId) {
    return request(COMMON_BASE_URL + subDomain + '/shop/fav/delete', false, 'post', {
      token: token,
      shopId: shopId
    });
  },
  userAttendantFavPut: function userAttendantFavPut(token, attendantId) {
    return request('/userAttendantFav/add', true, 'post', {
      token: token,
      attendantId: attendantId
    });
  },
  userAttendantFavCheck: function userAttendantFavCheck(token, attendantId) {
    return request('/userAttendantFav/check', true, 'get', {
      token: token,
      attendantId: attendantId
    });
  },
  userAttendantFavList: function userAttendantFavList(data) {
    return request('/userAttendantFav/list', true, 'post', data);
  },
  userAttendantFavDelete: function userAttendantFavDelete(token, attendantId) {
    return request('/userAttendantFav/delete', true, 'post', {
      token: token,
      attendantId: attendantId
    });
  },
  addComment: function addComment(data) {
    return request(COMMON_BASE_URL + subDomain + '/comment/add', false, 'post', data);
  },
  commentList: function commentList(data) {
    return request('/comment/list', true, 'post', data);
  },
  commentListV2: function commentListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/comment/list/v2', false, 'post', data);
  },
  delComment: function delComment(data) {
    return request(COMMON_BASE_URL + subDomain + '/comment/del', false, 'post', data);
  },
  modifyUserInfo: function modifyUserInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/modify', false, 'post', data);
  },
  modifyUserInfoV2: function modifyUserInfoV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/modify', false, 'post', data);
  },
  bindSaleman: function bindSaleman(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/bindSaleman', false, 'post', data);
  },
  modifyUserPassword: function modifyUserPassword(token, pwdOld, pwdNew) {
    return request(COMMON_BASE_URL + subDomain + '/user/modify/password', false, 'post', {
      token: token,
      pwdOld: pwdOld,
      pwdNew: pwdNew
    });
  },
  modifyUserPasswordByUserName: function modifyUserPasswordByUserName(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/username/modifyPassword', false, 'post', data);
  },
  anonymousUserInfo: function anonymousUserInfo(id) {
    return request('/user/anonymous/info', true, 'get', {
      id: id
    });
  },
  uniqueId: function uniqueId() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/uniqueId/get', false, 'get', {
      type: type
    });
  },
  sequence: function sequence() {
    var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var defValue = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/uniqueId/sequence', false, 'get', {
      type: type,
      defValue: defValue
    });
  },
  queryBarcode: function queryBarcode() {
    var barcode = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/barcode/info', false, 'get', {
      barcode: barcode
    });
  },
  luckyInfo: function luckyInfo(id) {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/info/v2', false, 'get', {
      id: id
    });
  },
  luckyInfoJoin: function luckyInfoJoin(id, token) {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join', false, 'post', {
      id: id,
      token: token
    });
  },
  luckyInfoJoinMy: function luckyInfoJoinMy(id, token) {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join/my', false, 'get', {
      id: id,
      token: token
    });
  },
  luckyInfoJoinLogs: function luckyInfoJoinLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/luckyInfo/join/logs', false, 'post', data);
  },
  jsonList: function jsonList(data) {
    return request('/json/list', true, 'post', data);
  },
  jsonListV2: function jsonListV2(data) {
    return request('/json/list/v2', true, 'post', data);
  },
  jsonSet: function jsonSet(data) {
    return request('/json/set', true, 'post', data);
  },
  jsonDelete: function jsonDelete(token, id) {
    return request('/json/delete', true, 'post', {
      token: token,
      id: id
    });
  },
  jsonTop: function jsonTop(token, id, isTop) {
    return request('/json/top', true, 'post', {
      token: token,
      id: id,
      isTop: isTop
    });
  },
  jsonHighlight: function jsonHighlight(token, id, isHighlight) {
    return request('/json/highlight', true, 'post', {
      token: token,
      id: id,
      isHighlight: isHighlight
    });
  },
  jsonListV3: function jsonListV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/json/list', true, 'post', data);
  },
  jsonSetV2: function jsonSetV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/json/set', true, 'post', data);
  },
  jsonDeleteV2: function jsonDeleteV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/json/delete', true, 'post', data);
  },
  jsonTopv2: function jsonTopv2(data) {
    return request(COMMON_BASE_URL + subDomain + '/json/top', true, 'post', data);
  },
  jsonHighlightv2: function jsonHighlightv2(data) {
    return request(COMMON_BASE_URL + subDomain + '/json/highlight', true, 'post', data);
  },
  graphValidateCodeUrl: function graphValidateCodeUrl() {
    var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : Math.random();
    var _url = COMMON_BASE_URL + '/code?key=' + key;
    return _url;
  },
  graphValidateCodeCheck: function graphValidateCodeCheck() {
    var key = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : Math.random();
    var code = arguments.length > 1 ? arguments[1] : undefined;
    return request(COMMON_BASE_URL + '/check', true, 'post', {
      key: key,
      code: code
    });
  },
  shortUrl: function shortUrl() {
    var url = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request('/common/short-url/shorten', false, 'post', {
      url: url
    });
  },
  shortUrlV2: function shortUrlV2(content) {
    return request('/common/short-url/shorten/v2', false, 'post', {
      content: content
    });
  },
  shortUrlExpand: function shortUrlExpand(suffix) {
    return request('/common/short-url/expand', false, 'post', {
      suffix: suffix
    });
  },
  smsValidateCode: function smsValidateCode(mobile) {
    var key = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var picCode = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/get', false, 'get', {
      mobile: mobile,
      key: key,
      picCode: picCode
    });
  },
  smsValidateCodeByToken: function smsValidateCodeByToken(token) {
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/get-by-token', false, 'get', {
      token: token
    });
  },
  smsValidateCodeCheck: function smsValidateCodeCheck(mobile, code) {
    return request(COMMON_BASE_URL + subDomain + '/verification/sms/check', false, 'post', {
      mobile: mobile,
      code: code
    });
  },
  mailValidateCode: function mailValidateCode(mail) {
    return request(COMMON_BASE_URL + subDomain + '/verification/mail/get', false, 'get', {
      mail: mail
    });
  },
  mailValidateCodeCheck: function mailValidateCodeCheck(mail, code) {
    return request(COMMON_BASE_URL + subDomain + '/verification/mail/check', false, 'post', {
      mail: mail,
      code: code
    });
  },
  mapDistance: function mapDistance(lat1, lng1, lat2, lng2) {
    return request('/common/map/distance', false, 'get', {
      lat1: lat1,
      lng1: lng1,
      lat2: lat2,
      lng2: lng2
    });
  },
  mapDistanceNavigation: function mapDistanceNavigation(key, mode, from, to) {
    return request('/common/map/qq/distance', false, 'post', {
      key: key,
      mode: mode,
      from: from,
      to: to
    });
  },
  mapQQAddress: function mapQQAddress() {
    var location = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var coord_type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '5';
    return request('/common/map/qq/address', false, 'get', {
      location: location,
      coord_type: coord_type
    });
  },
  mapQQAddressV2: function mapQQAddressV2(key, location) {
    var coord_type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '5';
    return request('/common/map/qq/address', false, 'get', {
      key: key,
      location: location,
      coord_type: coord_type
    });
  },
  mapQQSearch: function mapQQSearch(data) {
    return request('/common/map/qq/search', false, 'post', data);
  },
  mapQQSearchV2: function mapQQSearchV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/search', false, 'post', data);
  },
  mapDistanceNavigationV2: function mapDistanceNavigationV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/distance', false, 'post', data);
  },
  mapQQAddressV3: function mapQQAddressV3(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/qq/address', false, 'post', data);
  },
  mapGeocoder: function mapGeocoder(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/geocoder', false, 'post', data);
  },
  mapDrive: function mapDrive(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/drive', false, 'post', data);
  },
  mapAddressToGps: function mapAddressToGps(data) {
    return request(COMMON_BASE_URL + subDomain + '/map/addressToGps', false, 'post', data);
  },
  virtualTraderList: function virtualTraderList(data) {
    return request('/virtualTrader/list', true, 'post', data);
  },
  virtualTraderDetail: function virtualTraderDetail(token, id) {
    return request('/virtualTrader/info', true, 'get', {
      token: token,
      id: id
    });
  },
  virtualTraderBuy: function virtualTraderBuy(token, id) {
    return request('/virtualTrader/buy', true, 'post', {
      token: token,
      id: id
    });
  },
  virtualTraderMyBuyLogs: function virtualTraderMyBuyLogs(data) {
    return request('/virtualTrader/buy/logs', true, 'post', data);
  },
  virtualTraderListV2: function virtualTraderListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/list', false, 'post', data);
  },
  virtualTraderDetailV2: function virtualTraderDetailV2(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/info', false, 'get', {
      token: token,
      id: id
    });
  },
  virtualTraderBuyV2: function virtualTraderBuyV2(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/buy', false, 'post', {
      token: token,
      id: id
    });
  },
  virtualTraderMyBuyLogsV2: function virtualTraderMyBuyLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/virtualTrader/buy/logs', false, 'post', data);
  },
  queuingTypes: function queuingTypes() {
    var status = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/queuing/types', false, 'get', {
      status: status
    });
  },
  queuingGet: function queuingGet(token, typeId) {
    var mobile = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/queuing/get', false, 'post', {
      token: token,
      typeId: typeId,
      mobile: mobile
    });
  },
  queuingMy: function queuingMy(token) {
    var typeId = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var status = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/queuing/my', false, 'get', {
      token: token,
      typeId: typeId,
      status: status
    });
  },
  idcardCheck: function idcardCheck(token, name, idCardNo) {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard', false, 'post', {
      token: token,
      name: name,
      idCardNo: idCardNo
    });
  },
  idcardCheckManualReview: function idcardCheckManualReview(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard/manualReview', false, 'post', data);
  },
  idcardCheckManualReviewInfo: function idcardCheckManualReviewInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/idcard/manualReview/info', false, 'get', {
      token: token
    });
  },
  userTagList: function userTagList(data) {
    return request(COMMON_BASE_URL + subDomain + '/userTag/list', false, 'post', data);
  },
  userTagCertificateQuery: function userTagCertificateQuery(token) {
    return request(COMMON_BASE_URL + subDomain + '/userTag/certificate/query', false, 'get', {
      token: token
    });
  },
  userTagCertificate: function userTagCertificate(data) {
    return request(COMMON_BASE_URL + subDomain + '/userTag/certificate', false, 'post', data);
  },
  bindSeller: function bindSeller(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/bindSeller', false, 'post', data);
  },
  loginout: function loginout(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/loginout', false, 'get', {
      token: token
    });
  },
  userLogedList: function userLogedList(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/logedUserList', false, 'get', {
      token: token
    });
  },
  userDelete: function userDelete(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/delete', false, 'post', {
      token: token
    });
  },
  dynamicUserCode: function dynamicUserCode(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/dynamicUserCode', false, 'get', {
      token: token
    });
  },
  userLevelList: function userLevelList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/level/list', false, 'post', data);
  },
  userLevelDetail: function userLevelDetail(levelId) {
    return request(COMMON_BASE_URL + subDomain + '/user/level/info', false, 'get', {
      id: levelId
    });
  },
  userLevelPrices: function userLevelPrices(levelId) {
    return request(COMMON_BASE_URL + subDomain + '/user/level/prices', false, 'get', {
      levelId: levelId
    });
  },
  userLevelBuy: function userLevelBuy(token, priceId) {
    var isAutoRenew = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var remark = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/level/buy', false, 'post', {
      token: token,
      userLevelPriceId: priceId,
      isAutoRenew: isAutoRenew,
      remark: remark
    });
  },
  userLevelBuyLogs: function userLevelBuyLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/level/buyLogs', false, 'post', data);
  },
  messageList: function messageList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/message/list', false, 'post', data);
  },
  messageRead: function messageRead(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/user/message/read', false, 'post', {
      token: token,
      id: id
    });
  },
  messageDelete: function messageDelete(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/user/message/del', false, 'post', {
      token: token,
      id: id
    });
  },
  bindOpenid: function bindOpenid(token, code) {
    // SDK文档到这里
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid', false, 'post', {
      token: token,
      code: code,
      type: 2
    });
  },
  bindOpenidV2: function bindOpenidV2(token, code, appid) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid/v2', false, 'post', {
      token: token,
      code: code,
      appid: appid
    });
  },
  bindOpenidV11: function bindOpenidV11(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/bindOpenid', false, 'post', data);
  },
  encryptedData: function encryptedData(code, _encryptedData, iv) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxapp/decode/encryptedData', false, 'post', {
      code: code,
      encryptedData: _encryptedData,
      iv: iv
    });
  },
  voteItems: function voteItems(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/items', false, 'post', data);
  },
  voteItemDetail: function voteItemDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/vote/info', false, 'get', {
      id: id
    });
  },
  vote: function vote(token, voteId, items, remark) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote', false, 'post', {
      token: token,
      voteId: voteId,
      items: items.join(),
      remark: remark
    });
  },
  voteCategory: function voteCategory(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/category', false, 'post', data);
  },
  myVote: function myVote(token, voteId) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/info', false, 'get', {
      token: token,
      voteId: voteId
    });
  },
  myVoteV2: function myVoteV2(token, voteId) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/info/v2', false, 'get', {
      token: token,
      voteId: voteId
    });
  },
  voteLogs: function voteLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/list', false, 'post', data);
  },
  voteGroups: function voteGroups(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/groups', false, 'post', data);
  },
  voteGroupsDetail: function voteGroupsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/vote/groups/detail', false, 'get', data);
  },
  myInviteVoteJoinList: function myInviteVoteJoinList(data) {
    return request(COMMON_BASE_URL + subDomain + '/vote/myInviteLoinList', false, 'post', data);
  },
  yuyueItemPublish: function yuyueItemPublish(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/publish', false, 'post', data);
  },
  yuyueItems: function yuyueItems(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/items', false, 'post', data);
  },
  yuyueItemDetail: function yuyueItemDetail(id) {
    var token = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info', false, 'get', {
      id: id,
      token: token
    });
  },
  yuyueItemDelete: function yuyueItemDelete(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/del', false, 'post', {
      token: token,
      id: id
    });
  },
  yuyueJoin: function yuyueJoin(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join', false, 'post', data);
  },
  yuyueJoinPay: function yuyueJoinPay(token, joinId) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/pay', false, 'post', {
      token: token,
      joinId: joinId
    });
  },
  yuyueJoinUpdate: function yuyueJoinUpdate(token, joinId, extJsonStr) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/update', false, 'post', {
      token: token,
      joinId: joinId,
      extJsonStr: extJsonStr
    });
  },
  yuyueLike: function yuyueLike(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/like', false, 'post', data);
  },
  yuyueJoinDelete: function yuyueJoinDelete(token, joinId) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/delJoin', false, 'post', {
      token: token,
      id: joinId
    });
  },
  yuyueServered: function yuyueServered(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/servered', false, 'post', data);
  },
  yuyueMyJoinInfo: function yuyueMyJoinInfo(token, joinId) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/info', false, 'post', {
      token: token,
      joinId: joinId
    });
  },
  yuyueMyJoinLogs: function yuyueMyJoinLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/join/list', false, 'post', data);
  },
  yuyueTeams: function yuyueTeams(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/teams', false, 'post', data);
  },
  yuyueTeamDetail: function yuyueTeamDetail(teamId) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team', false, 'get', {
      teamId: teamId
    });
  },
  yuyueTeamMembers: function yuyueTeamMembers(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team/members', false, 'post', data);
  },
  yuyueTeamDeleteMember: function yuyueTeamDeleteMember(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/info/team/members/del', false, 'post', data);
  },
  yuyueFavList: function yuyueFavList(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/list', false, 'post', data);
  },
  yuyueFavAdd: function yuyueFavAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/add', false, 'post', data);
  },
  yuyueFavDelete: function yuyueFavDelete(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/delete', false, 'post', data);
  },
  yuyueFavCheck: function yuyueFavCheck(data) {
    return request(COMMON_BASE_URL + subDomain + '/yuyue/fav/check', false, 'get', data);
  },
  register_email: function register_email(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/email/register', false, 'post', data);
  },
  login_email: function login_email(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/email/login', false, 'post', data);
  },
  bindEmail: function bindEmail(token, email, code) {
    var pwd = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/email/bindEmail', false, 'post', {
      token: token,
      email: email,
      code: code,
      pwd: pwd
    });
  },
  goodsDynamic: function goodsDynamic(type) {
    return request(COMMON_BASE_URL + subDomain + '/site/goods/dynamic', false, 'get', {
      type: type
    });
  },
  goodsDynamicV2: function goodsDynamicV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/site/goods/dynamic/v2', false, 'get', data);
  },
  usersDynamic: function usersDynamic(type) {
    return request(COMMON_BASE_URL + subDomain + '/site/user/dynamic', false, 'get', {
      type: type
    });
  },
  fetchSubDomainByWxappAppid: function fetchSubDomainByWxappAppid(appid) {
    return request(COMMON_BASE_URL + '/subdomain/appid/wxapp', false, 'get', {
      appid: appid
    });
  },
  cmsArticleFavPut: function cmsArticleFavPut(token, newsId) {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/add', false, 'post', {
      token: token,
      newsId: newsId
    });
  },
  cmsArticleFavCheck: function cmsArticleFavCheck(token, newsId) {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/check', false, 'get', {
      token: token,
      newsId: newsId
    });
  },
  cmsArticleFavList: function cmsArticleFavList(data) {
    return request('/cms/news/fav/list', true, 'post', data);
  },
  cmsArticleFavListV2: function cmsArticleFavListV2(data) {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/list/v2', false, 'post', data);
  },
  cmsArticleFavDeleteById: function cmsArticleFavDeleteById(token, id) {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/delete', false, 'post', {
      token: token,
      id: id
    });
  },
  cmsArticleFavDeleteByNewsId: function cmsArticleFavDeleteByNewsId(token, newsId) {
    return request(CMS_BASE_URL + subDomain + '/cms/news/fav/delete', false, 'post', {
      token: token,
      newsId: newsId
    });
  },
  shippingCarInfo: function shippingCarInfo(token) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/info', false, 'get', {
      token: token,
      type: type
    });
  },
  shippingCarInfoAddItem: function shippingCarInfoAddItem(token, goodsId, number, sku, addition) {
    var type = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/add', false, 'post', {
      token: token,
      goodsId: goodsId,
      number: number,
      sku: sku && sku.length > 0 ? JSON.stringify(sku) : '',
      addition: addition && addition.length > 0 ? JSON.stringify(addition) : '',
      type: type
    });
  },
  shippingCarInfoAddItemV2: function shippingCarInfoAddItemV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/add', false, 'post', data);
  },
  shippingCarInfoModifyNumber: function shippingCarInfoModifyNumber(token, key, number) {
    var type = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/modifyNumber', false, 'post', {
      token: token,
      key: key,
      number: number,
      type: type
    });
  },
  shippingCarInfoRemoveItem: function shippingCarInfoRemoveItem(token, key) {
    var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/remove', false, 'post', {
      token: token,
      key: key,
      type: type
    });
  },
  shippingCartSelected: function shippingCartSelected(token, key, selected) {
    var type = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/select', false, 'post', {
      token: token,
      key: key,
      selected: selected,
      type: type
    });
  },
  shippingCarInfoRemoveAll: function shippingCarInfoRemoveAll(token) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shopping-cart/empty', false, 'post', {
      token: token,
      type: type
    });
  },
  growthLogs: function growthLogs(data) {
    return request('/growth/logs', true, 'post', data);
  },
  exchangeScoreToGrowth: function exchangeScoreToGrowth(token, deductionScore) {
    return request('/growth/exchange', true, 'post', {
      token: token,
      deductionScore: deductionScore
    });
  },
  growthLogsV2: function growthLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/growthLog/logs', false, 'post', data);
  },
  exchangeScoreToGrowthV2: function exchangeScoreToGrowthV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/growthLog/exchange', false, 'post', data);
  },
  wxaMpLiveRooms: function wxaMpLiveRooms() {
    return request(COMMON_BASE_URL + subDomain + '/wx/live/rooms', false, 'get');
  },
  wxaMpLiveRoomHisVedios: function wxaMpLiveRoomHisVedios(roomId) {
    return request(COMMON_BASE_URL + subDomain + '/wx/live/his', false, 'get', {
      roomId: roomId
    });
  },
  peisonFeeList: function peisonFeeList() {
    return request(COMMON_BASE_URL + subDomain + '/fee/peisong/list', false, 'get');
  },
  peisongMembers: function peisongMembers(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/list', false, 'post', data);
  },
  peisongMemberInfo: function peisongMemberInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/info', false, 'get', {
      token: token
    });
  },
  peisongMemberChangeWorkStatus: function peisongMemberChangeWorkStatus(token) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/change-work-status', false, 'post', {
      token: token
    });
  },
  peisongMemberStatistics: function peisongMemberStatistics(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/member/statistics', false, 'post', data);
  },
  peisongOrdersGrabbing: function peisongOrdersGrabbing(token) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/grabbing', false, 'get', {
      token: token
    });
  },
  peisongOrders: function peisongOrders(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/list', false, 'post', data);
  },
  peisongOrderGrab: function peisongOrderGrab(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/grab', false, 'post', data);
  },
  peisongOrderDetail: function peisongOrderDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/detail', false, 'get', {
      token: token,
      id: id
    });
  },
  peisongOrderEstimatedCompletionTime: function peisongOrderEstimatedCompletionTime(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/estimatedCompletionTime', false, 'post', data);
  },
  peisongStartService: function peisongStartService(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/start-service', false, 'post', data);
  },
  peisongEndService: function peisongEndService(data) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/end-service', false, 'post', data);
  },
  peisongEndServiceRemark: function peisongEndServiceRemark(token, id, remarkEnd) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/end-service/remarkEnd', false, 'post', {
      token: token,
      id: id,
      remarkEnd: remarkEnd
    });
  },
  peisongOrderAllocation: function peisongOrderAllocation(token, id, uid) {
    return request(COMMON_BASE_URL + subDomain + '/peisong/order/allocation', false, 'post', {
      token: token,
      id: id,
      uid: uid
    });
  },
  siteStatistics: function siteStatistics() {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics', false, 'get');
  },
  orderStatistics: function orderStatistics(token) {
    return request(COMMON_BASE_URL + subDomain + '/order/statistics', false, 'get', {
      token: token
    });
  },
  orderStatisticsv2: function orderStatisticsv2(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/statistics', false, 'get', data);
  },
  siteStatisticsSaleroom: function siteStatisticsSaleroom(data) {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/saleroom', false, 'get', data);
  },
  siteStatisticsSaleroomYear: function siteStatisticsSaleroomYear() {
    var year = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/saleroom/year', false, 'get', {
      year: year
    });
  },
  bonusLog: function bonusLog(data) {
    return request('/bonusLog/list', true, 'post', data);
  },
  bonusLogV2: function bonusLogV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/bonusLog/list', false, 'post', data);
  },
  mtjAsset: function mtjAsset(token) {
    return request('/mtj/asset', true, 'get', {
      token: token
    });
  },
  mtjSetting: function mtjSetting() {
    return request('/mtj/setting', true, 'get');
  },
  mtjLogs: function mtjLogs(data) {
    return request('/mtj/logs', true, 'post', data);
  },
  mtjStatistics: function mtjStatistics() {
    return request('/site/statistics/mjt', true, 'get');
  },
  mtjTransfer: function mtjTransfer(data) {
    return request('/mtj/transfer', true, 'post', data);
  },
  mtjTransferLogs: function mtjTransferLogs(data) {
    return request('/mtj/transfer/logs', true, 'post', data);
  },
  mtjAssetV2: function mtjAssetV2(token) {
    return request(COMMON_BASE_URL + subDomain + '/mtj/asset', true, 'get', {
      token: token
    });
  },
  mtjSettingV2: function mtjSettingV2() {
    return request(COMMON_BASE_URL + subDomain + '/mtj/setting', true, 'get');
  },
  mtjLogsV2: function mtjLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/mtj/logs', true, 'post', data);
  },
  mtjStatisticsV2: function mtjStatisticsV2() {
    return request(COMMON_BASE_URL + subDomain + '/site/statistics/mjt', true, 'get');
  },
  mtjTransferV2: function mtjTransferV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/mtj/transfer', true, 'post', data);
  },
  mtjTransferLogsV2: function mtjTransferLogsV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/mtj/transfer/logs', true, 'post', data);
  },
  wxOpenAuthorization: function wxOpenAuthorization(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/authorization', false, 'post', data);
  },
  wxOpenRegister: function wxOpenRegister(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/register', false, 'post', data);
  },
  wxOpenBindOpenid: function wxOpenBindOpenid(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/bindOpenid/v2', false, 'post', data);
  },
  wxOpenLogin: function wxOpenLogin(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/wxsns/login', false, 'post', data);
  },
  userAttentioncheck: function userAttentioncheck(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/check', false, 'get', {
      token: token,
      uid: uid
    });
  },
  userAttentionAdd: function userAttentionAdd(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/add', false, 'post', {
      token: token,
      uid: uid
    });
  },
  userAttentionRemove: function userAttentionRemove(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/remove', false, 'post', {
      token: token,
      uid: uid
    });
  },
  userAttentionMeList: function userAttentionMeList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/attention-me', false, 'post', data);
  },
  userMyAttentionList: function userMyAttentionList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/my-attention', false, 'post', data);
  },
  userAttentionDetail: function userAttentionDetail(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/detail', false, 'get', {
      token: token,
      uid: uid
    });
  },
  userAttentionStatistics: function userAttentionStatistics(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/attention/statistics', false, 'get', {
      token: token
    });
  },
  cyTableToken: function cyTableToken(tableId, key) {
    return request('/cyTable/token', true, 'post', {
      id: tableId,
      k: key
    });
  },
  cyTableAddOrder: function cyTableAddOrder(data) {
    return request('/cyTable/add-order', true, 'post', data);
  },
  cyTablePayOrder: function cyTablePayOrder(data) {
    return request('/cyTable/pay-order', true, 'post', data);
  },
  cyTableInfo: function cyTableInfo(id) {
    return request('/cyTable/info', true, 'get', {
      id: id
    });
  },
  cyTableList: function cyTableList(data) {
    return request('/cyTable/list', true, 'post', data);
  },
  goodsTimesSchedule: function goodsTimesSchedule() {
    var goodsId = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var propertyChildIds = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var brandId = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var categoryId = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/schedule', false, 'post', {
      goodsId: goodsId,
      propertyChildIds: propertyChildIds,
      brandId: brandId,
      categoryId: categoryId
    });
  },
  goodsTimesDays: function goodsTimesDays(goodsId) {
    var propertyChildIds = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/days', false, 'post', {
      goodsId: goodsId,
      propertyChildIds: propertyChildIds
    });
  },
  goodsTimesDayItems: function goodsTimesDayItems(day, goodsId) {
    var propertyChildIds = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/times/items', false, 'post', {
      day: day,
      goodsId: goodsId,
      propertyChildIds: propertyChildIds
    });
  },
  goodsBrandList: function goodsBrandList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/list', false, 'post', data);
  },
  goodsBrandDetail: function goodsBrandDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/detail', false, 'get', {
      id: id
    });
  },
  wxappServiceLogin: function wxappServiceLogin(data) {
    return request('/user/wxappService/login', true, 'post', data);
  },
  wxappServiceLoginWxaMobile: function wxappServiceLoginWxaMobile(data) {
    return request('/user/wxappService/login/mobile', true, 'post', data);
  },
  wxappServiceRegisterComplex: function wxappServiceRegisterComplex(data) {
    return request('/user/wxappService/register/complex', true, 'post', data);
  },
  wxappServiceRegisterSimple: function wxappServiceRegisterSimple(data) {
    return request('/user/wxappService/register/simple', true, 'post', data);
  },
  wxappServiceAuthorize: function wxappServiceAuthorize(data) {
    return request('/user/wxappService/authorize', true, 'post', data);
  },
  wxappServiceBindMobile: function wxappServiceBindMobile(data) {
    return request('/user/wxappService/bindMobile', true, 'post', data);
  },
  wxappServiceBindMobileV2: function wxappServiceBindMobileV2(data) {
    return request('/user/wxappService/bindMobile/v2', true, 'post', data);
  },
  wxappServiceBindOpenid: function wxappServiceBindOpenid(data) {
    return request('/user/wxappService/bindOpenid', true, 'post', data);
  },
  wxappServiceEncryptedData: function wxappServiceEncryptedData(data) {
    return request('/user/wxappService/decode/encryptedData', true, 'post', data);
  },
  trtcUserSig: function trtcUserSig(token) {
    return request('/trtc/userSig', true, 'get', {
      token: token
    });
  },
  setPayPassword: function setPayPassword(token, pwd) {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/set', false, 'post', {
      token: token,
      pwd: pwd
    });
  },
  modifyPayPassword: function modifyPayPassword(token, pwdOld, pwdNew) {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/modify', false, 'post', {
      token: token,
      pwdOld: pwdOld,
      pwdNew: pwdNew
    });
  },
  resetPayPassword: function resetPayPassword(mobile, code, pwd) {
    return request(COMMON_BASE_URL + subDomain + '/user/paypwd/reset', false, 'post', {
      mobile: mobile,
      code: code,
      pwd: pwd
    });
  },
  adPosition: function adPosition(key) {
    return request(COMMON_BASE_URL + subDomain + '/site/adPosition/info', false, 'get', {
      key: key
    });
  },
  adPositionBatch: function adPositionBatch(keys) {
    return request(COMMON_BASE_URL + subDomain + '/site/adPosition/batch', false, 'get', {
      keys: keys
    });
  },
  momentsCategory: function momentsCategory() {
    return request(COMMON_BASE_URL + subDomain + '/momentsCategory/list', false, 'get');
  },
  momentsList: function momentsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/moments/list', false, 'post', data);
  },
  momentsdetail: function momentsdetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/moments/detail', false, 'get', {
      id: id
    });
  },
  goodsVisitLog: function goodsVisitLog(data) {
    return request('/goods/visitLog', true, 'post', data);
  },
  goodsVisitLogAdd: function goodsVisitLogAdd(data) {
    return request('/goods/visitLog/add', true, 'post', data);
  },
  goodsVisitLogDelete: function goodsVisitLogDelete(data) {
    return request('/goods/visitLog/delete', true, 'post', data);
  },
  goodsVisitLogClear: function goodsVisitLogClear(token) {
    return request('/goods/visitLog/clear', true, 'post', {
      token: token
    });
  },
  goodsVisitLogV2: function goodsVisitLogV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog', false, 'post', data);
  },
  goodsVisitLogAddV2: function goodsVisitLogAddV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/add', false, 'post', data);
  },
  goodsVisitLogDeleteV2: function goodsVisitLogDeleteV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/delete', false, 'post', data);
  },
  goodsVisitLogClearV2: function goodsVisitLogClearV2(token) {
    return request(COMMON_BASE_URL + subDomain + '/goods/visitLog/clear', false, 'post', {
      token: token
    });
  },
  channelDataPush: function channelDataPush(key, content) {
    return request(COMMON_BASE_URL + subDomain + '/channelData/push', false, 'post', {
      key: key,
      content: content
    });
  },
  channelDataPull: function channelDataPull(key) {
    return request(COMMON_BASE_URL + subDomain + '/channelData/pull', false, 'get', {
      key: key
    });
  },
  bindPartner: function bindPartner(token, partnerId) {
    return request(COMMON_BASE_URL + subDomain + '/user/bindPartner', false, 'post', {
      token: token,
      uid: partnerId
    });
  },
  partnerSetting: function partnerSetting() {
    return request(COMMON_BASE_URL + subDomain + '/partner/setting', false, 'get');
  },
  partnerBindTeamLeader: function partnerBindTeamLeader(token, uid) {
    return request(COMMON_BASE_URL + subDomain + '/partner/bindTeamLeader', false, 'post', {
      token: token,
      uid: uid
    });
  },
  partnerBuyTeamLeader: function partnerBuyTeamLeader(token) {
    return request(COMMON_BASE_URL + subDomain + '/partner/buy', false, 'post', {
      token: token
    });
  },
  partnerBuyyPartner: function partnerBuyyPartner(token) {
    return request(COMMON_BASE_URL + subDomain + '/partner/buyPartner', false, 'post', {
      token: token
    });
  },
  partnerMembersStatistics: function partnerMembersStatistics(token) {
    return request(COMMON_BASE_URL + subDomain + '/partner/members/statistics', false, 'get', {
      token: token
    });
  },
  partnerMembers: function partnerMembers(data) {
    return request(COMMON_BASE_URL + subDomain + '/partner/members', false, 'post', data);
  },
  partnerWithdrawalLogList: function partnerWithdrawalLogList(data) {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/list', false, 'post', data);
  },
  partnerWithdrawalLogSuccess: function partnerWithdrawalLogSuccess(data) {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/success', false, 'post', data);
  },
  partnerWithdrawalLogRefuse: function partnerWithdrawalLogRefuse(data) {
    return request(COMMON_BASE_URL + subDomain + '/partner/withdrawalLog/refuse', false, 'post', data);
  },
  myLiveRooms: function myLiveRooms(data) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my', false, 'post', data);
  },
  liveRooms: function liveRooms(data) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/list', false, 'post', data);
  },
  myLiveRoomsInfo: function myLiveRoomsInfo(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my/info', false, 'get', {
      token: token,
      id: id
    });
  },
  liveRoomsInfo: function liveRoomsInfo(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/info', false, 'get', {
      token: token,
      id: id
    });
  },
  liveRoomGoodsMainly: function liveRoomGoodsMainly(data) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/goods/mainly', false, 'post', data);
  },
  stopLiveRoom: function stopLiveRoom(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/my/stop', false, 'post', {
      token: token,
      id: id
    });
  },
  likeLiveRoom: function likeLiveRoom(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/liveRooms/like', false, 'post', {
      token: token,
      id: id
    });
  },
  liveRoomOnlineUsers: function liveRoomOnlineUsers(token, roomId) {
    return request('/websocket/rest/liveRoom/onlines', false, 'get', {
      token: token,
      roomId: roomId
    });
  },
  liveRoomKickOutUser: function liveRoomKickOutUser(token, roomId, uid) {
    return request('/websocket/rest/liveRoom/kickOut', false, 'post', {
      token: token,
      roomId: roomId,
      uid: uid
    });
  },
  mockApi: function mockApi(groupName, apiName, method) {
    return request(COMMON_BASE_URL + subDomain + "/mock/".concat(groupName, "/").concat(apiName), false, method);
  },
  tourJourneyList: function tourJourneyList(type, refId) {
    return request(COMMON_BASE_URL + subDomain + '/tourJourney/list', false, 'get', {
      type: type,
      refId: refId
    });
  },
  userBankSelectBanks: function userBankSelectBanks() {
    return request(COMMON_BASE_URL + subDomain + '/userBank/banks', false, 'get');
  },
  userBankInfo: function userBankInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/userBank/info', false, 'get', {
      token: token
    });
  },
  userBankBind: function userBankBind(data) {
    return request(COMMON_BASE_URL + subDomain + '/userBank/bind', false, 'post', data);
  },
  userBankUnBind: function userBankUnBind(token) {
    return request(COMMON_BASE_URL + subDomain + '/userBank/unbind', false, 'post', {
      token: token
    });
  },
  // 京东VOP相关接口
  jdvopGoodsList: function jdvopGoodsList(data) {
    return request("/jdvop/".concat(merchantId, "/goods/list"), false, 'post', data);
  },
  jdvopGoodsListV2: function jdvopGoodsListV2(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/list"), false, 'post', data);
  },
  jdvopGoodsListV3: function jdvopGoodsListV3(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/v2/list"), false, 'post', data);
  },
  jdvopGoodsCheckCanBuy: function jdvopGoodsCheckCanBuy(data) {
    return request("/jdvop/".concat(merchantId, "/goods/checkCanBuy"), false, 'post', data);
  },
  jdvopGoodsCheckCanBuyV2: function jdvopGoodsCheckCanBuyV2(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/checkCanBuy"), false, 'post', data);
  },
  jdvopGoodsCheckCanBuyV3: function jdvopGoodsCheckCanBuyV3(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/v2/getSkusAllSaleState"), false, 'post', data);
  },
  jdvopGoodsDetail: function jdvopGoodsDetail(goodsId) {
    return request("/jdvop/".concat(merchantId, "/goods/detail"), false, 'get', {
      skuId: goodsId,
      queryExts: 'wxintroduction'
    });
  },
  jdvopGoodsDetailV2: function jdvopGoodsDetailV2(goodsId) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/detail"), false, 'get', {
      skuId: goodsId,
      queryExts: 'wxintroduction'
    });
  },
  jdvopGoodsDetailV3: function jdvopGoodsDetailV3(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/v2/detail"), false, 'get', data);
  },
  jdvopGoodsSkuImages: function jdvopGoodsSkuImages(goodsId) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/skuImages"), false, 'get', {
      skuId: goodsId
    });
  },
  jdvopGoodsSkuImagesV2: function jdvopGoodsSkuImagesV2(goodsId) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/v2/skuImages"), false, 'get', {
      skuId: goodsId
    });
  },
  jdVopSkuGoodsSaleRule: function jdVopSkuGoodsSaleRule(skuId) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/goods/v2/checkSkuSaleList"), false, 'get', {
      skuId: skuId
    });
  },
  jdvopCartInfo: function jdvopCartInfo(token) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/info"), false, 'get', {
      token: token
    });
  },
  jdvopCartAdd: function jdvopCartAdd(data) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/add"), false, 'post', data);
  },
  jdvopCartModifyNumber: function jdvopCartModifyNumber(token, key, number) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/modifyNumber"), false, 'post', {
      token: token,
      key: key,
      number: number
    });
  },
  jdvopCartSelect: function jdvopCartSelect(token, key, selected) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/select"), false, 'post', {
      token: token,
      key: key,
      selected: selected
    });
  },
  jdvopCartRemove: function jdvopCartRemove(token, key) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/remove"), false, 'post', {
      token: token,
      key: key
    });
  },
  jdvopCartEmpty: function jdvopCartEmpty(token) {
    return request("/jdvop/".concat(merchantId, "/shopping-cart/empty"), false, 'post', {
      token: token
    });
  },
  jdvopCartInfoV2: function jdvopCartInfoV2(token) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/info"), false, 'get', {
      token: token
    });
  },
  jdvopCartAddV2: function jdvopCartAddV2(data) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/add"), false, 'post', data);
  },
  jdvopCartModifyNumberV2: function jdvopCartModifyNumberV2(token, key, number) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/modifyNumber"), false, 'post', {
      token: token,
      key: key,
      number: number
    });
  },
  jdvopCartSelectV2: function jdvopCartSelectV2(token, key, selected) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/select"), false, 'post', {
      token: token,
      key: key,
      selected: selected
    });
  },
  jdvopCartRemoveV2: function jdvopCartRemoveV2(token, key) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/remove"), false, 'post', {
      token: token,
      key: key
    });
  },
  jdvopCartEmptyV2: function jdvopCartEmptyV2(token) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/shopping-cart/empty"), false, 'post', {
      token: token
    });
  },
  jdvopCategory: function jdvopCategory(pid) {
    return request("https://jdvop.apifm.com/jdvop/".concat(merchantId, "/category/list"), false, 'get', {
      pid: pid
    });
  },
  jdvopCategory46: function jdvopCategory46(pid) {
    return request("https://jdvop.apifm.com/jdvop/46/category/list", false, 'get', {
      pid: pid
    });
  },
  // 商家从区管进货
  jdvopJinhuoGoods: function jdvopJinhuoGoods(data) {
    return request('/vop/goods/list', true, 'post', data);
  },
  jdvopJinhuoGoodsDetail: function jdvopJinhuoGoodsDetail(token, skuId) {
    return request('/vop/goods/detail', true, 'get', {
      token: token,
      skuId: skuId
    });
  },
  // cps
  cpsJdGoodsCategory: function cpsJdGoodsCategory(parentId, grade) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/category', false, 'get', {
      parentId: parentId,
      grade: grade
    });
  },
  cpsJdGoodsSearch: function cpsJdGoodsSearch(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/search', false, 'post', data);
  },
  cpsJdGoodsDetail: function cpsJdGoodsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/detail', false, 'get', data);
  },
  cpsJdGoodsSetExt: function cpsJdGoodsSetExt(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/ext/set', false, 'post', data);
  },
  cpsJdGoodsQueryExt: function cpsJdGoodsQueryExt(skuId) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/ext/query', false, 'get', {
      skuId: skuId
    });
  },
  cpsJdGoodsShotUrl: function cpsJdGoodsShotUrl(token, skuId) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/shotUrl', false, 'get', {
      token: token,
      skuId: skuId
    });
  },
  cpsJdGoodsShotUrlSite: function cpsJdGoodsShotUrlSite(token, materialUrl, couponUrl) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdGoods/shotUrl/site', false, 'post', {
      token: token,
      materialUrl: materialUrl,
      couponUrl: couponUrl
    });
  },
  cpsJdOrders: function cpsJdOrders(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdOrder/list', false, 'post', data);
  },
  cpsJdOrderDetail: function cpsJdOrderDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/cpsJdOrder/detail', false, 'get', {
      token: token,
      id: id
    });
  },
  cpsPddBeian: function cpsPddBeian(token) {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/beian', false, 'get', {
      token: token
    });
  },
  cpsPddGoodsDetail: function cpsPddGoodsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/detail', false, 'get', data);
  },
  cpsPddGoodsShotUrl: function cpsPddGoodsShotUrl(token, goodsSign) {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddGoods/shotUrl', false, 'get', {
      token: token,
      goodsSign: goodsSign
    });
  },
  cpsPddOrders: function cpsPddOrders(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddOrder/list', false, 'post', data);
  },
  cpsPddOrderDetail: function cpsPddOrderDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/cpsPddOrder/detail', false, 'get', {
      token: token,
      id: id
    });
  },
  cpsTaobaoGoodsDetail: function cpsTaobaoGoodsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/detail', false, 'get', data);
  },
  cpsTaobaoGoodsShotUrl: function cpsTaobaoGoodsShotUrl(token, content) {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/shotUrl', false, 'post', {
      token: token,
      content: content
    });
  },
  cpsTaobaoGoodsKouling: function cpsTaobaoGoodsKouling(token, content) {
    return request(COMMON_BASE_URL + subDomain + '/cpsTaobaoGoods/kouling', false, 'post', {
      token: token,
      content: content
    });
  },
  // 回收
  recycleOrders: function recycleOrders(data) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/list', false, 'post', data);
  },
  recycleOrderApply: function recycleOrderApply(data) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/apply', false, 'post', data);
  },
  recycleOrderDetail: function recycleOrderDetail(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/detail', false, 'get', {
      token: token,
      id: id
    });
  },
  recycleOrderFahuo: function recycleOrderFahuo(data) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/fahuo', false, 'post', data);
  },
  recycleOrderClose: function recycleOrderClose(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/close', false, 'post', {
      token: token,
      id: id
    });
  },
  recycleOrderDelete: function recycleOrderDelete(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/recycleOrder/del', false, 'post', {
      token: token,
      id: id
    });
  },
  // 会员卡
  cardList: function cardList(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/list', false, 'get', data);
  },
  cardInfo: function cardInfo(id) {
    return request(COMMON_BASE_URL + subDomain + '/card/info', false, 'get', {
      id: id
    });
  },
  cardBuy: function cardBuy(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/card/buy', false, 'post', {
      token: token,
      id: id
    });
  },
  cardMyList: function cardMyList(token) {
    return request(COMMON_BASE_URL + subDomain + '/card/my', false, 'get', {
      token: token
    });
  },
  cardMyLogs: function cardMyLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/logs', false, 'post', data);
  },
  cardExchangeFromPwd: function cardExchangeFromPwd(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/exchange', false, 'post', data);
  },
  cardShareOpen: function cardShareOpen(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/share/open', false, 'post', data);
  },
  cardShareClose: function cardShareClose(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/share/close', false, 'post', data);
  },
  cardShareFetch: function cardShareFetch(data) {
    return request(COMMON_BASE_URL + subDomain + '/card/share/fetch', false, 'post', data);
  },
  // 收藏卡片
  collectCardHis: function collectCardHis(data) {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/del', false, 'post', data);
  },
  collectCardInfo: function collectCardInfo(number) {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/cardInfo', false, 'get', {
      number: number
    });
  },
  collectCardHisInfo: function collectCardHisInfo(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/hisInfo', false, 'get', {
      token: token,
      id: id
    });
  },
  collectCardBind: function collectCardBind(data) {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/bind', false, 'post', data);
  },
  collectCardUnBind: function collectCardUnBind(token, id, smsCode) {
    return request(COMMON_BASE_URL + subDomain + '/collectCard/unbind', false, 'post', {
      token: token,
      id: id,
      smsCode: smsCode
    });
  },
  // 其他
  bengenSaleTongjiList: function bengenSaleTongjiList(data) {
    return request('/bengenSaleTongji/list', true, 'post', data);
  },
  bengenSaleTongjiRank: function bengenSaleTongjiRank(data) {
    return request('/bengenSaleTongji/rank', true, 'get', data);
  },
  // 购买课程
  courseInfoList: function courseInfoList(data) {
    return request('/courseInfo/list', true, 'post', data);
  },
  courseInfo: function courseInfo(id) {
    return request('/courseInfo/info', true, 'get', {
      id: id
    });
  },
  courseBuyLogPublic: function courseBuyLogPublic(data) {
    return request('/courseBuyLog/public', true, 'post', data);
  },
  courseBuyLogMy: function courseBuyLogMy(data) {
    return request('/courseBuyLog/my', true, 'post', data);
  },
  courseInfoBuy: function courseInfoBuy(data) {
    return request('/courseBuyLog/buy', true, 'post', data);
  },
  courseInfoBuyLogPay: function courseInfoBuyLogPay(token, orderId) {
    return request('/courseBuyLog/pay', true, 'post', {
      token: token,
      orderId: orderId
    });
  },
  courseInfoBuyLogDetail: function courseInfoBuyLogDetail(token, id) {
    var hxNumber = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request('/courseBuyLog/detail', true, 'get', {
      token: token,
      id: id,
      hxNumber: hxNumber
    });
  },
  courseInfoBuyLogClose: function courseInfoBuyLogClose(token, orderId) {
    return request('/courseBuyLog/close', true, 'post', {
      token: token,
      orderId: orderId
    });
  },
  courseInfoBuyLogDelete: function courseInfoBuyLogDelete(token, orderId) {
    return request('/courseBuyLog/del', true, 'post', {
      token: token,
      orderId: orderId
    });
  },
  courseInfoListV2: function courseInfoListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/courseInfo/list', false, 'post', data);
  },
  courseInfoV2: function courseInfoV2(id) {
    return request(COMMON_BASE_URL + subDomain + '/courseInfo/info', false, 'get', {
      id: id
    });
  },
  courseBuyLogPublicV2: function courseBuyLogPublicV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/public', false, 'post', data);
  },
  courseBuyLogMyV2: function courseBuyLogMyV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/my', false, 'post', data);
  },
  courseInfoBuyV2: function courseInfoBuyV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/buy', false, 'post', data);
  },
  courseInfoBuyLogPayV2: function courseInfoBuyLogPayV2(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/pay', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  courseInfoBuyLogDetailV2: function courseInfoBuyLogDetailV2(token, id) {
    var hxNumber = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/detail', false, 'get', {
      token: token,
      id: id,
      hxNumber: hxNumber
    });
  },
  courseInfoBuyLogCloseV2: function courseInfoBuyLogCloseV2(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/close', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  courseInfoBuyLogDeleteV2: function courseInfoBuyLogDeleteV2(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/courseBuyLog/del', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  // 橱窗
  chuchuanSettingInfo: function chuchuanSettingInfo(uid) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuan/info', false, 'get', {
      uid: uid
    });
  },
  chuchuanSettingModify: function chuchuanSettingModify(data) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuan/modify', false, 'post', data);
  },
  chuchuanGoodsList: function chuchuanGoodsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/list', false, 'post', data);
  },
  chuchuanGoodsAdd: function chuchuanGoodsAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/add', false, 'post', data);
  },
  chuchuanGoodsRemove: function chuchuanGoodsRemove(token, goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/remove', false, 'post', {
      token: token,
      goodsId: goodsId
    });
  },
  chuchuanGoodsCheck: function chuchuanGoodsCheck(token, goodsId) {
    return request(COMMON_BASE_URL + subDomain + '/chuchuanGoods/check', false, 'get', {
      token: token,
      goodsId: goodsId
    });
  },
  // 寄存
  jicunGoodsList: function jicunGoodsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/jicunGoods/list', false, 'post', data);
  },
  jicunGoodsDetail: function jicunGoodsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/jicunGoods/detail', false, 'get', data);
  },
  // stripe
  stripeAddCard: function stripeAddCard(data) {
    return request('/pay/stripe/addCard', true, 'post', data);
  },
  stripeCardList: function stripeCardList(token) {
    return request('/pay/stripe/cardList', true, 'get', {
      token: token
    });
  },
  stripeDelCard: function stripeDelCard(token, cardId) {
    return request('/pay/stripe/deleteCard', true, 'post', {
      token: token,
      cardId: cardId
    });
  },
  stripeCharge: function stripeCharge(data) {
    return request('/pay/stripe/charge', true, 'post', data);
  },
  // ocr
  ocrBusinessLicense: function ocrBusinessLicense(imageUrl) {
    return request(COMMON_BASE_URL + subDomain + '/ocr/businessLicense', false, 'post', {
      imageUrl: imageUrl
    });
  },
  ocrIdcard: function ocrIdcard(imageUrl) {
    return request(COMMON_BASE_URL + subDomain + '/ocr/idcard', false, 'post', {
      imageUrl: imageUrl
    });
  },
  ocrBankcard: function ocrBankcard(imageUrl) {
    return request(COMMON_BASE_URL + subDomain + '/ocr/bankcard', false, 'post', {
      imageUrl: imageUrl
    });
  },
  ocrDriverLicense: function ocrDriverLicense(imageUrl) {
    return request(COMMON_BASE_URL + subDomain + '/ocr/driverLicense', false, 'post', {
      imageUrl: imageUrl
    });
  },
  // 朋友圈
  momentsPublish: function momentsPublish(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/publish', false, 'post', data);
  },
  userMomentsList: function userMomentsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/list', false, 'post', data);
  },
  momentsDetail: function momentsDetail(token, momentsId) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/detail', false, 'get', {
      token: token,
      momentsId: momentsId
    });
  },
  momentsDelete: function momentsDelete(token, momentsId) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/del', false, 'post', {
      token: token,
      momentsId: momentsId
    });
  },
  momentsDeleteComment: function momentsDeleteComment(token, commentId) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/delCommon', false, 'post', {
      token: token,
      commentId: commentId
    });
  },
  momentsLike: function momentsLike(token, momentsId) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/like', false, 'post', {
      token: token,
      momentsId: momentsId
    });
  },
  momentsComment: function momentsComment(token, momentsId) {
    var uid = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var content = arguments.length > 3 ? arguments[3] : undefined;
    return request(COMMON_BASE_URL + subDomain + '/user/moments/comment', false, 'post', {
      token: token,
      momentsId: momentsId,
      uid: uid,
      content: content
    });
  },
  momentsCommentLogs: function momentsCommentLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/logs', false, 'post', data);
  },
  momentsLogsRead: function momentsLogsRead(token, logsIds) {
    return request(COMMON_BASE_URL + subDomain + '/user/moments/logRead', false, 'post', {
      token: token,
      logsIds: logsIds
    });
  },
  bottleMsgPublish: function bottleMsgPublish(data) {
    return request(COMMON_BASE_URL + subDomain + '/bottleMsg/publish', false, 'post', data);
  },
  bottleMsgSalvage: function bottleMsgSalvage(token) {
    return request(COMMON_BASE_URL + subDomain + '/bottleMsg/salvage', false, 'get', {
      token: token
    });
  },
  userInvoiceInfo: function userInvoiceInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/info', false, 'get', {
      token: token
    });
  },
  userInvoiceUnbind: function userInvoiceUnbind(token) {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/unbind', false, 'post', {
      token: token
    });
  },
  userInvoiceBind: function userInvoiceBind(data) {
    return request(COMMON_BASE_URL + subDomain + '/userInvoice/bind', false, 'post', data);
  },
  goodsLendsList: function goodsLendsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/goodsLends/list', false, 'post', data);
  },
  goodsLendsLogs: function goodsLendsLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/goodsLends/logs', false, 'post', data);
  },
  // 支付宝小程序
  aliappUserRegister: function aliappUserRegister(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/register', false, 'post', data);
  },
  aliappUserLogin: function aliappUserLogin(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/login', false, 'post', data);
  },
  aliappUserAuthorize: function aliappUserAuthorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/authorize', false, 'post', data);
  },
  aliappWebUserAuthorize: function aliappWebUserAuthorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliappweb/authorize', false, 'post', data);
  },
  aliappQrcode: function aliappQrcode(content) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/qrcode', false, 'post', {
      content: content
    });
  },
  aliappMiniappBindMobile: function aliappMiniappBindMobile(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/aliapp/bindMobile', false, 'post', data);
  },
  aliappBindMobile: function aliappBindMobile(data) {
    return request('/user/aliapp/bindMobile', true, 'post', data);
  },
  aliappGetMobile: function aliappGetMobile(encryptedData) {
    return request('/user/aliapp/getMobile', true, 'post', {
      encryptedData: encryptedData
    });
  },
  tempDataSet: function tempDataSet(key, content) {
    return request('/tempData/set', true, 'post', {
      key: key,
      content: content
    });
  },
  tempDataGet: function tempDataGet(key) {
    return request('/tempData/get', true, 'get', {
      key: key
    });
  },
  tempDataSetV2: function tempDataSetV2(key, content) {
    return request(COMMON_BASE_URL + merchantId + '/tempData/set', false, 'post', {
      key: key,
      content: content
    });
  },
  tempDataGetV2: function tempDataGetV2(key) {
    return request(COMMON_BASE_URL + merchantId + '/tempData/get', false, 'get', {
      key: key
    });
  },
  commonDatetime: function commonDatetime() {
    return request(COMMON_BASE_URL + subDomain + '/common/datetime', false, 'get');
  },
  commonDays: function commonDays() {
    var startDay = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var days = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/common/days', false, 'get', {
      startDay: startDay,
      days: days
    });
  },
  commonDiffMillis: function commonDiffMillis() {
    var d1 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var d2 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/common/diffMillis', false, 'get', {
      d1: d1,
      d2: d2
    });
  },
  // 企业应用 组织/成员/网盘
  organizePrices: function organizePrices() {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/prices', true, 'get');
  },
  organizeCreate: function organizeCreate(data) {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/create', true, 'post', data);
  },
  organizeUpgrade: function organizeUpgrade(data) {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/upgrade', true, 'post', data);
  },
  organizeCreateV2: function organizeCreateV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/createV2', true, 'post', data);
  },
  organizeUpgradeV2: function organizeUpgradeV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/organizeInfo/upgradeV2', true, 'post', data);
  },
  organizeModify: function organizeModify(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/modify', true, 'post', data);
  },
  organizeJoinKey: function organizeJoinKey(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/joinKey', true, 'get', data);
  },
  organizeJoin: function organizeJoin(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/join', true, 'post', data);
  },
  organizeGrantAdmin: function organizeGrantAdmin(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/grantAdmin', true, 'post', data);
  },
  organizeKick: function organizeKick(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kick', true, 'post', data);
  },
  organizeKickAllMembers: function organizeKickAllMembers(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kickAllMembers', true, 'post', data);
  },
  organizeKickSelf: function organizeKickSelf(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/kickSelf', true, 'post', data);
  },
  organizeNick: function organizeNick(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/nick', true, 'post', data);
  },
  organizeDelete: function organizeDelete(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/deleteOrganize', true, 'post', data);
  },
  organizeMyOrganizeInfo: function organizeMyOrganizeInfo(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/myOrganizeInfo', true, 'post', data);
  },
  organizeDetail: function organizeDetail(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/organizeDetail', true, 'get', data);
  },
  organizeMembers: function organizeMembers(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeInfo/members', true, 'post', data);
  },
  organizeNoticeList: function organizeNoticeList(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/list', true, 'post', data);
  },
  organizeNoticeDetail: function organizeNoticeDetail(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/detail', true, 'get', data);
  },
  organizeNoticeSave: function organizeNoticeSave(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/save', true, 'post', data);
  },
  organizeNoticeDelete: function organizeNoticeDelete(data) {
    return request(CMS_BASE_URL + subDomain + '/organizeNotice/del', true, 'post', data);
  },
  organizePanUploadGetSignature: function organizePanUploadGetSignature(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/uploadGetSignature', true, 'post', data);
  },
  organizePanUploadV2: function organizePanUploadV2(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/upload', true, 'post', data);
  },
  organizePanDownloadV2: function organizePanDownloadV2(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/download', true, 'get', data);
  },
  organizePanFiles: function organizePanFiles(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/files', true, 'post', data);
  },
  organizePanModify: function organizePanModify(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/modify', true, 'post', data);
  },
  organizePanDelete: function organizePanDelete(data) {
    return request(CMS_BASE_URL + subDomain + '/organizePan/del', true, 'post', data);
  },
  newsExtFieldList: function newsExtFieldList(token, organizeId, newsId) {
    return request('/newsExtField/extFields', true, 'get', {
      token: token,
      organizeId: organizeId,
      newsId: newsId
    });
  },
  newsExtFieldDynamic: function newsExtFieldDynamic(token, newsId) {
    return request('/newsExtField/dynamic', true, 'get', {
      token: token,
      newsId: newsId
    });
  },
  newsExtFieldSet: function newsExtFieldSet(data) {
    return request('/newsExtField/setField', true, 'post', data);
  },
  newsExtFieldInit: function newsExtFieldInit(data) {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/initFields', true, 'post', data);
  },
  newsExtFieldListV2: function newsExtFieldListV2(data) {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/extFields', true, 'get', data);
  },
  newsExtFieldDynamicV2: function newsExtFieldDynamicV2(data) {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/dynamic', true, 'get', data);
  },
  newsExtFieldSetV2: function newsExtFieldSetV2(data) {
    return request(CMS_BASE_URL + subDomain + '/newsExtField/setField', true, 'post', data);
  },
  userAttendantList: function userAttendantList(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/list', false, 'post', data);
  },
  userAttendantDetail: function userAttendantDetail(id) {
    var token = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/detail', false, 'get', {
      id: id,
      token: token
    });
  },
  userAttendantGoods: function userAttendantGoods(id) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/goods', false, 'get', {
      id: id
    });
  },
  userAttendantGoodsSet: function userAttendantGoodsSet(token, ids) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/goodsSet', false, 'post', {
      token: token,
      ids: ids
    });
  },
  userAttendantBindShop: function userAttendantBindShop(token, shopId) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/bindShop', false, 'post', {
      shopId: shopId,
      token: token
    });
  },
  userAttendantUnBindShop: function userAttendantUnBindShop(token) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/unbindShop', false, 'post', {
      token: token
    });
  },
  userAttendantChangeStatus: function userAttendantChangeStatus(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/changeStatus', false, 'post', data);
  },
  userAttendantDaysTimesAttendant: function userAttendantDaysTimesAttendant(goodsId, day) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant', false, 'get', {
      goodsId: goodsId,
      day: day
    });
  },
  userAttendantDaysTimesAttendantSetQuery: function userAttendantDaysTimesAttendantSetQuery(token, day) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant/set/query', false, 'get', {
      token: token,
      day: day
    });
  },
  userAttendantDaysTimesAttendantSet: function userAttendantDaysTimesAttendantSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/daysTimesAttendant/set', false, 'post', data);
  },
  userAttendantListReputation: function userAttendantListReputation(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/listReputation', false, 'post', data);
  },
  userAttendantShowPics: function userAttendantShowPics(id) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPics', false, 'get', {
      id: id
    });
  },
  userAttendantShowPicsAdd: function userAttendantShowPicsAdd(token, url) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPicsAdd', false, 'post', {
      token: token,
      url: url
    });
  },
  userAttendantShowPicsDel: function userAttendantShowPicsDel(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/showPicsDel', false, 'post', {
      token: token,
      id: id
    });
  },
  userAttendantUpdate: function userAttendantUpdate(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/update', false, 'post', data);
  },
  userAttendantUpdatePosition: function userAttendantUpdatePosition(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/updatePosition', false, 'post', data);
  },
  userAttendantUpdateUseful: function userAttendantUpdateUseful(data) {
    return request(COMMON_BASE_URL + subDomain + '/user/attendant/useful', false, 'post', data);
  },
  userAttendantOrderServing: function userAttendantOrderServing(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/serving', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  userAttendantOrderRejectOrder: function userAttendantOrderRejectOrder(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/rejectOrder', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  userAttendantOrderSuccess: function userAttendantOrderSuccess(token, orderId) {
    return request(COMMON_BASE_URL + subDomain + '/order/success', false, 'post', {
      token: token,
      orderId: orderId
    });
  },
  shopCategory: function shopCategory() {
    return request(COMMON_BASE_URL + subDomain + '/shopCategory/all', false, 'get');
  },
  shopCategoryDetail: function shopCategoryDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/shopCategory/info', false, 'get', {
      id: id
    });
  },
  yudingStatistics: function yudingStatistics(day) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/yudingStatistics', false, 'get', {
      day: day
    });
  },
  contactList: function contactList() {
    return request(COMMON_BASE_URL + subDomain + '/contact/list', false, 'get');
  },
  distributedLock: function distributedLock(key, seconds) {
    return request(COMMON_BASE_URL + subDomain + '/distributedLock/lock', false, 'get', {
      key: key,
      seconds: seconds
    });
  },
  distributedLockRelease: function distributedLockRelease(key) {
    return request(COMMON_BASE_URL + subDomain + '/distributedLock/lock', false, 'get', {
      key: key
    });
  },
  communitySetting: function communitySetting() {
    return request(COMMON_BASE_URL + subDomain + '/community/setting', false, 'get');
  },
  communityLeaderApply: function communityLeaderApply(data) {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/apply', false, 'post', data);
  },
  communityLeaderApplyInfo: function communityLeaderApplyInfo(token) {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/apply/info', false, 'get', {
      token: token
    });
  },
  communityLeaderBuy: function communityLeaderBuy(token) {
    return request(COMMON_BASE_URL + subDomain + '/communityLeader/buy', false, 'post', {
      token: token
    });
  },
  communityOrderFahuo: function communityOrderFahuo(data) {
    return request(COMMON_BASE_URL + subDomain + '/communityOrder/fahuo', false, 'post', data);
  },
  wxmpOpenid: function wxmpOpenid(code) {
    return request('/user/wxmp/openid', true, 'get', {
      code: code
    });
  },
  listingSet: function listingSet() {
    return request(COMMON_BASE_URL + subDomain + '/listingSet/info', false, 'get');
  },
  listingMyListing: function listingMyListing(token) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/myListing', false, 'get', {
      token: token
    });
  },
  listingSave: function listingSave(data) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/save', false, 'post', data);
  },
  listingDetail: function listingDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/detail', false, 'get', {
      id: id
    });
  },
  listingCancel: function listingCancel(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/cancel', false, 'post', {
      token: token,
      id: id
    });
  },
  listingSuccess: function listingSuccess(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/success', false, 'post', {
      token: token,
      id: id
    });
  },
  listingDelete: function listingDelete(token, id) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/delete', false, 'post', {
      token: token,
      id: id
    });
  },
  listingAddGoods: function listingAddGoods(data) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/addGoods', false, 'post', data);
  },
  listingRemoveGoods: function listingRemoveGoods(data) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/removeGoods', false, 'post', data);
  },
  listingJoinList: function listingJoinList(data) {
    return request(COMMON_BASE_URL + subDomain + '/listingInfo/joinList', false, 'post', data);
  },
  attendantAcceptOrder: function attendantAcceptOrder(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/acceptOrder', false, 'post', data);
  },
  orderCancelOrderPeriod: function orderCancelOrderPeriod(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/cancelOrderPeriod', false, 'post', data);
  },
  orderStartOrderPeriod: function orderStartOrderPeriod(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/startOrderPeriod', false, 'post', data);
  },
  shansongCourierInfo: function shansongCourierInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/shansongCourierInfo', false, 'get', data);
  },
  shansongOrderInfo: function shansongOrderInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/shansongOrderInfo', false, 'get', data);
  },
  userAttendantOrderStatistics: function userAttendantOrderStatistics(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/statisticsJishi', false, 'get', data);
  },
  keloopOrderLogs: function keloopOrderLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/keloop/orderLogs', false, 'get', data);
  },
  keloopCourierTag: function keloopCourierTag(data) {
    return request(COMMON_BASE_URL + subDomain + '/order/keloop/courierTag', false, 'get', data);
  },
  workingHoursMySubmitLogs: function workingHoursMySubmitLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/mySubmitLogs', false, 'post', data);
  },
  workingHoursSubmit: function workingHoursSubmit(data) {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/submit', false, 'post', data);
  },
  workingHoursBossReport: function workingHoursBossReport(data) {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/bossReport', false, 'post', data);
  },
  workingHoursMyProject: function workingHoursMyProject(data) {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/myProject', false, 'post', data);
  },
  workingHoursProjectInfo: function workingHoursProjectInfo(code) {
    return request(COMMON_BASE_URL + subDomain + '/workingHours/project', false, 'get', {
      code: code
    });
  },
  bestpayProCreateOrder: function bestpayProCreateOrder(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/bestpay/proCreateOrder', false, 'post', data);
  },
  bestpayH5: function bestpayH5(data) {
    return request(COMMON_BASE_URL + subDomain + '/pay/bestpay/h5', false, 'get', data);
  },
  shopIotDevices: function shopIotDevices(data) {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/devices', false, 'get', data);
  },
  shopIotCmds: function shopIotCmds(data) {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/cmds', false, 'get', data);
  },
  shopIotExecute: function shopIotExecute(data) {
    return request(COMMON_BASE_URL + subDomain + '/shopIot/execute', false, 'post', data);
  },
  wxTemplateNumberList: function wxTemplateNumberList(token) {
    return request(COMMON_BASE_URL + subDomain + '/wxTemplateNumber/list', false, 'get', {
      token: token
    });
  },
  wxTemplateNumberSubscribe: function wxTemplateNumberSubscribe(data) {
    return request(COMMON_BASE_URL + subDomain + '/wxTemplateNumber/subscribe', false, 'post', data);
  },
  errandsTaskPublish: function errandsTaskPublish(data) {
    return request('/errandsTask/publish', true, 'post', data);
  },
  errandsTaskPay: function errandsTaskPay(data) {
    return request('/errandsTask/pay', true, 'post', data);
  },
  errandsTaskAccept: function errandsTaskAccept(data) {
    return request('/errandsTask/accept', true, 'post', data);
  },
  errandsTaskFinish: function errandsTaskFinish(data) {
    return request('/errandsTask/finish', true, 'post', data);
  },
  errandsTaskSuccess: function errandsTaskSuccess(data) {
    return request('/errandsTask/success', true, 'post', data);
  },
  activityVoteInfoList: function activityVoteInfoList(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/list', false, 'post', data);
  },
  activityVoteInfoJoinList: function activityVoteInfoJoinList(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/joinList', false, 'post', data);
  },
  activityVoteInfoDetail: function activityVoteInfoDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/detail', false, 'get', {
      id: id
    });
  },
  activityVoteInfoJoinDetail: function activityVoteInfoJoinDetail(joinId) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/joinDetail', false, 'get', {
      joinId: joinId
    });
  },
  activityVoteInfoScoreToVotes: function activityVoteInfoScoreToVotes(activityId) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/scoreToVotes', false, 'get', {
      activityId: activityId
    });
  },
  activityVoteInfoFetchVoteNumber: function activityVoteInfoFetchVoteNumber(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/fetchVoteNumber', false, 'post', data);
  },
  activityVoteInfoJoin: function activityVoteInfoJoin(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/join', false, 'post', data);
  },
  activityVoteInfoVote: function activityVoteInfoVote(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/vote', false, 'post', data);
  },
  activityVoteBlance: function activityVoteBlance(token, activityId) {
    return request(COMMON_BASE_URL + subDomain + '/activityVoteInfo/balance', false, 'get', {
      token: token,
      activityId: activityId
    });
  },
  stringsToPlainText: function stringsToPlainText(content) {
    var len = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    return request('/common/strings/plainText', true, 'post', {
      content: content,
      len: len
    });
  },
  blindBoxFriendsMatch: function blindBoxFriendsMatch(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/match', false, 'post', data);
  },
  blindBoxFriendsPush: function blindBoxFriendsPush(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/push', false, 'post', data);
  },
  blindBoxFriendsPay: function blindBoxFriendsPay(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pay', false, 'post', data);
  },
  blindBoxFriendsChangeStatus: function blindBoxFriendsChangeStatus(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/changeStatus', false, 'post', data);
  },
  blindBoxFriendsDelete: function blindBoxFriendsDelete(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/delete', false, 'post', data);
  },
  blindBoxFriendsPullLogs: function blindBoxFriendsPullLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pullLogs', false, 'post', data);
  },
  blindBoxFriendsPushLogs: function blindBoxFriendsPushLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/pushLogs', false, 'post', data);
  },
  blindBoxFriendsRechargeRule: function blindBoxFriendsRechargeRule() {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/rechargeRule', false, 'get');
  },
  blindBoxFriendsBuyPullTimes: function blindBoxFriendsBuyPullTimes(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/buyPullTimes', false, 'post', data);
  },
  blindBoxFriendsUnlock: function blindBoxFriendsUnlock(data) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/unlock', false, 'post', data);
  },
  blindBoxFriendsBalance: function blindBoxFriendsBalance(token) {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/balance', false, 'get', {
      token: token
    });
  },
  blindBoxFriendsSetting: function blindBoxFriendsSetting() {
    return request(COMMON_BASE_URL + subDomain + '/blindBoxFriends/setting', false, 'get');
  },
  cpactivityInfoDetail: function cpactivityInfoDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/detail', false, 'get', {
      id: id
    });
  },
  cpactivityUpdateUserInfo: function cpactivityUpdateUserInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/updateUserInfo', false, 'post', data);
  },
  cpactivityJoinDetail: function cpactivityJoinDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/join', false, 'get', data);
  },
  cpactivityJoin: function cpactivityJoin(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/join', false, 'post', data);
  },
  cpactivityJoinDynamics: function cpactivityJoinDynamics(cpactivityId) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/joinDynamics', false, 'get', {
      cpactivityId: cpactivityId
    });
  },
  cpactivityPay: function cpactivityPay(data) {
    return request(COMMON_BASE_URL + subDomain + '/cpactivityInfo/pay', false, 'post', data);
  },
  volcesArkCreateChatCompletion: function volcesArkCreateChatCompletion(message) {
    return request(COMMON_BASE_URL + subDomain + '/volcesArk/createChatCompletion', false, 'post', {
      message: message
    });
  },
  volcesArkChatCompletionResult: function volcesArkChatCompletionResult(key) {
    return request(COMMON_BASE_URL + subDomain + '/volcesArk/result', false, 'get', {
      key: key
    });
  },
  fsmSetting: function fsmSetting() {
    return request(COMMON_BASE_URL + subDomain + '/fsm/setting', false, 'get');
  },
  fsmDeviceModels: function fsmDeviceModels() {
    return request(COMMON_BASE_URL + subDomain + '/fsm/deviceModels', false, 'get');
  },
  fsmSaleOrderSubmit: function fsmSaleOrderSubmit(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/submit', false, 'post', data);
  },
  fsmSaleOrderLeftNumber: function fsmSaleOrderLeftNumber(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/leftNumber', false, 'get', data);
  },
  fsmSaleOrderList: function fsmSaleOrderList(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/list', false, 'post', data);
  },
  fsmSaleOrderInfo: function fsmSaleOrderInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/saleOrder/info', false, 'get', data);
  },
  fsmCheck: function fsmCheck(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/check', false, 'post', data);
  },
  installOrderSubmit: function installOrderSubmit(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/submit', false, 'post', data);
  },
  installOrderList: function installOrderList(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/list', false, 'post', data);
  },
  installOrderInfo: function installOrderInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/info', false, 'get', data);
  },
  installOrderShareBind: function installOrderShareBind(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/shareBind', false, 'post', data);
  },
  installOrderBind: function installOrderBind(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/installOrder/bind', false, 'post', data);
  },
  fsmInstallOrderBindList: function fsmInstallOrderBindList(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderBind/list', false, 'post', data);
  },
  fsmInstallOrderBindExtendWarranty: function fsmInstallOrderBindExtendWarranty(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderBind/extendWarranty', false, 'post', data);
  },
  fsmInstallOrderSubsidyRecord: function fsmInstallOrderSubsidyRecord(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/fsmInstallOrderSubsidyRecord/list', false, 'post', data);
  },
  fsmReadProduct: function fsmReadProduct(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsm/readProduct', false, 'get', data);
  },
  fsmRepairSubmit: function fsmRepairSubmit(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/submit', false, 'post', data);
  },
  fsmRepairList: function fsmRepairList(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/list', false, 'post', data);
  },
  fsmRepairInfo: function fsmRepairInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/info', false, 'get', data);
  },
  fsmRepairClose: function fsmRepairClose(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/close', false, 'post', data);
  },
  fsmRepairAdditionalInformation: function fsmRepairAdditionalInformation(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/additionalInformation', false, 'post', data);
  },
  fsmRepairUpload: function fsmRepairUpload(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/upload', false, 'post', data);
  },
  compressImage: function compressImage(src, quality) {
    // https://developers.weixin.qq.com/miniprogram/dev/api/media/image/wx.compressImage.html
    return new Promise(function (resolve, reject) {
      wx.compressImage({
        src: src,
        quality: quality,
        success: function success(res) {
          resolve(res);
        },
        fail: function fail(error) {
          reject(error);
        }
      });
    });
  },
  fsmRepairReturnFactory: function fsmRepairReturnFactory(data) {
    return request(COMMON_BASE_URL + subDomain + '/fsmRepair/returnFactory', false, 'post', data);
  },
  activityMallInfoInfo: function activityMallInfoInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/activityMallInfo/info', false, 'get', data);
  },
  coachInfoList: function coachInfoList(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/list', false, 'post', data);
  },
  coachInfoListReputation: function coachInfoListReputation(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/listReputation', false, 'post', data);
  },
  coachInfoMy: function coachInfoMy(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachInfo/my', false, 'get', data);
  },
  coachStudentList: function coachStudentList(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/list/v2', false, 'post', data);
  },
  coachStudentPublicList: function coachStudentPublicList(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/publicList', false, 'post', data);
  },
  coachStudentMyCoachs: function coachStudentMyCoachs(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/myCoachs', false, 'post', data);
  },
  coachStudentDetail: function coachStudentDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/coachStudent/detail/v2', false, 'get', data);
  },
  trainingList: function trainingList(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/list', false, 'post', data);
  },
  trainingPublicList: function trainingPublicList(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/publicList', false, 'post', data);
  },
  trainingSet: function trainingSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/set', false, 'post', data);
  },
  trainingDel: function trainingDel(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/del', false, 'post', data);
  },
  trainingItems: function trainingItems(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/items', false, 'get', data);
  },
  trainingEnrollment: function trainingEnrollment(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/enrollment', false, 'get', data);
  },
  trainingEnrollmentSet: function trainingEnrollmentSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/enrollment/set', false, 'post', data);
  },
  trainingComplete: function trainingComplete(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/complete', false, 'post', data);
  },
  trainingPhased: function trainingPhased(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/phased', false, 'post', data);
  },
  trainingPhasedSet: function trainingPhasedSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/phased/set', false, 'post', data);
  },
  trainingOpposition: function trainingOpposition(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/opposition', false, 'post', data);
  },
  trainingOppositionSet: function trainingOppositionSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/opposition/set', false, 'post', data);
  },
  trainingMatch: function trainingMatch(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/match', false, 'post', data);
  },
  trainingMatchSet: function trainingMatchSet(data) {
    return request(COMMON_BASE_URL + subDomain + '/training/match/set', false, 'post', data);
  },
  workSignList: function workSignList(data) {
    return request(COMMON_BASE_URL + subDomain + '/workSign/list', false, 'post', data);
  },
  workSignSign: function workSignSign(data) {
    return request(COMMON_BASE_URL + subDomain + '/workSign/sign', false, 'post', data);
  },
  riskAliyunGreenCheckText: function riskAliyunGreenCheckText(data) {
    return request(COMMON_BASE_URL + subDomain + '/riskAliyunGreen/check/text', false, 'post', data);
  },
  riskAliyunGreenCheckPic: function riskAliyunGreenCheckPic(data) {
    return request(COMMON_BASE_URL + subDomain + '/riskAliyunGreen/check/pic', false, 'post', data);
  },
  vodBaseAuthAndAddress: function vodBaseAuthAndAddress(data) {
    return request(COMMON_BASE_URL + subDomain + '/vodBase/authAndAddress', false, 'post', data);
  },
  tournamentGroups: function tournamentGroups(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/groups', false, 'get', data);
  },
  tournamentList: function tournamentList(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/list', false, 'post', data);
  },
  tournamentInfo: function tournamentInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/info', false, 'get', data);
  },
  tournamentSchedule: function tournamentSchedule(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/schedule', false, 'post', data);
  },
  tournamentInfoSchedule: function tournamentInfoSchedule(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/infoSchedule', false, 'get', data);
  },
  tournamentMembers: function tournamentMembers(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/members', false, 'post', data);
  },
  tournamentJoin: function tournamentJoin(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/join', false, 'post', data);
  },
  tournamentDrawNumbers: function tournamentDrawNumbers(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/draw', false, 'post', data);
  },
  tournamentMatchChart: function tournamentMatchChart(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/matchChart', false, 'get', data);
  },
  tournamentSubmitScore: function tournamentSubmitScore(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/submitScore', false, 'post', data);
  },
  tournamentUpdateScore: function tournamentUpdateScore(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/updateScore', false, 'post', data);
  },
  tournamentMyJoinList: function tournamentMyJoinList(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/myJoinList', false, 'post', data);
  },
  tournamentSetTable: function tournamentSetTable(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournament/setTable', false, 'post', data);
  },
  teacherInfoMy: function teacherInfoMy(data) {
    return request(COMMON_BASE_URL + subDomain + '/teacherInfo/my', false, 'get', data);
  },
  teacherStudentList: function teacherStudentList(data) {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/list', false, 'post', data);
  },
  teacherStudentListV2: function teacherStudentListV2(data) {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/v2/list', false, 'post', data);
  },
  teacherStudentSignLogsList: function teacherStudentSignLogsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/teacherStudent/myStudentSignLogs', false, 'post', data);
  },
  roomInfoList: function roomInfoList(data) {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/list', false, 'post', data);
  },
  roomInfoInfo: function roomInfoInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/info', false, 'get', data);
  },
  roomInfoSave: function roomInfoSave(data) {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/save', false, 'post', data);
  },
  roomInfoDel: function roomInfoDel(data) {
    return request(COMMON_BASE_URL + subDomain + '/roomInfo/del', false, 'post', data);
  },
  workDietList: function workDietList(data) {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/list', false, 'post', data);
  },
  workDietInfo: function workDietInfo(data) {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/info', false, 'get', data);
  },
  workDietSave: function workDietSave(data) {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/save', false, 'post', data);
  },
  workDietDel: function workDietDel(data) {
    return request(COMMON_BASE_URL + subDomain + '/workDiet/del', false, 'post', data);
  },
  workManageOtherList: function workManageOtherList(data) {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/list', false, 'post', data);
  },
  workManageOtherAdd: function workManageOtherAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/add', false, 'post', data);
  },
  workManageOtherDel: function workManageOtherDel(data) {
    return request(COMMON_BASE_URL + subDomain + '/workManageOther/del', false, 'post', data);
  },
  parentInfoMy: function parentInfoMy(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/my', false, 'get', data);
  },
  parentInfoJoinKey: function parentInfoJoinKey(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/joinKey', false, 'get', data);
  },
  parentInfoJoin: function parentInfoJoin(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentInfo/join', false, 'post', data);
  },
  parentStudentList: function parentStudentList(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/list', false, 'post', data);
  },
  parentStudentSignLogsList: function parentStudentSignLogsList(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/myStudentSignLogs', false, 'post', data);
  },
  parentStudentDetail: function parentStudentDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/detail', false, 'get', data);
  },
  parentStudentMyParents: function parentStudentMyParents(data) {
    return request(COMMON_BASE_URL + subDomain + '/parentStudent/myParents', false, 'post', data);
  },
  gameNumberBombBegin: function gameNumberBombBegin(data) {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/begin', false, 'post', data);
  },
  gameNumberBombGuess: function gameNumberBombGuess(data) {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/guess', false, 'post', data);
  },
  gameNumberBombLogs: function gameNumberBombLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/gameNumberBomb/logs', false, 'post', data);
  },
  goodsBrandFavList: function goodsBrandFavList(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/list', false, 'post', data);
  },
  goodsBrandFavAdd: function goodsBrandFavAdd(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/add', false, 'post', data);
  },
  goodsBrandFavCheck: function goodsBrandFavCheck(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/check', false, 'get', data);
  },
  goodsBrandFavDelete: function goodsBrandFavDelete(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/brand/fav/delete', false, 'post', data);
  },
  trainingItemCategoryList: function trainingItemCategoryList(data) {
    return request(COMMON_BASE_URL + subDomain + '/trainingItemCategory/list', false, 'get', data);
  },
  trainingItemCategoryDetail: function trainingItemCategoryDetail(id) {
    return request(COMMON_BASE_URL + subDomain + '/trainingItemCategory/info', false, 'get', {
      id: id
    });
  },
  goodsOutofstockRegistration: function goodsOutofstockRegistration(data) {
    return request(COMMON_BASE_URL + subDomain + '/shop/goods/outofstockRegistration', false, 'post', data);
  },
  ventrataProducts: function ventrataProducts(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/products', false, 'get', data);
  },
  ventrataProductDetail: function ventrataProductDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/productDetail', false, 'get', data);
  },
  ventrataAvailability: function ventrataAvailability(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/availability', false, 'post', data);
  },
  ventrataBookings: function ventrataBookings(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookings', false, 'post', data);
  },
  ventrataBookingsCancel: function ventrataBookingsCancel(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsCancel', false, 'post', data);
  },
  ventrataBookingsConfirm: function ventrataBookingsConfirm(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsConfirm', false, 'post', data);
  },
  ventrataBookingsDetail: function ventrataBookingsDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsDetail', false, 'get', data);
  },
  ventrataBookingsUpdate: function ventrataBookingsUpdate(data) {
    return request(COMMON_BASE_URL + subDomain + '/ventrata/bookingsUpdate', false, 'post', data);
  },
  dabAddressList: function dabAddressList(data) {
    return request(COMMON_BASE_URL + subDomain + '/dab/addressList', false, 'get', data);
  },
  dabAddressDetail: function dabAddressDetail(data) {
    return request(COMMON_BASE_URL + subDomain + '/dab/addressDetail', false, 'get', data);
  },
  dabGetBusinessPartner: function dabGetBusinessPartner(data) {
    return request(COMMON_BASE_URL + subDomain + '/dab/getBusinessPartner', false, 'get', data);
  },
  dabGetInventories: function dabGetInventories(data) {
    return request(COMMON_BASE_URL + subDomain + '/dab/getInventories', false, 'get', data);
  },
  dabGetPrice: function dabGetPrice(data) {
    return request(COMMON_BASE_URL + subDomain + '/dab/getPrice', false, 'get', data);
  },
  yaduoBasicLogin: function yaduoBasicLogin(data) {
    return request(COMMON_BASE_URL + subDomain + '/yaduo/basicLogin', false, 'get', data);
  },
  yaduoUnbind: function yaduoUnbind(data) {
    return request(COMMON_BASE_URL + subDomain + '/yaduo/unbind', false, 'post', data);
  },
  photoList: function photoList(data) {
    return request(COMMON_BASE_URL + subDomain + '/photo/list', false, 'post', data);
  },
  photoBuyLogs: function photoBuyLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/photo/buyLogs', false, 'post', data);
  },
  photoBuyLogsLogs: function photoBuyLogsLogs(data) {
    return request(COMMON_BASE_URL + subDomain + '/photo/buyLogs/logs', false, 'get', data);
  },
  photoBuy: function photoBuy(data) {
    return request(COMMON_BASE_URL + subDomain + '/photo/buy', false, 'post', data);
  },
  photoPay: function photoPay(data) {
    return request(COMMON_BASE_URL + subDomain + '/photo/pay', false, 'post', data);
  },
  tournamentScoreList: function tournamentScoreList(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournamentScore/list', false, 'post', data);
  },
  tournamentScoreLogList: function tournamentScoreLogList(data) {
    return request(COMMON_BASE_URL + subDomain + '/tournamentScore/logs', false, 'post', data);
  },
  centerUserAddressList: function centerUserAddressList(data) {
    return request(COMMON_BASE_URL + subDomain + '/centerUserAddress/list', false, 'post', data);
  },
  tgBotAuthorize: function tgBotAuthorize(data) {
    return request(COMMON_BASE_URL + subDomain + '/tg/bot/authorize', false, 'post', data);
  },
  tgBotPayStar: function tgBotPayStar(data) {
    return request(COMMON_BASE_URL + subDomain + '/tg/bot/pay/star', false, 'post', data);
  },
  gameUserEnergyNeonBlockRush: function gameUserEnergyNeonBlockRush(data) {
    return request(COMMON_BASE_URL + subDomain + '/gameUserEnergy/neonBlockRush', false, 'get', data);
  },
  neonBlockRushStart: function neonBlockRushStart(data) {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/start', false, 'post', data);
  },
  neonBlockRushFinish: function neonBlockRushFinish(data) {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/finish', false, 'post', data);
  },
  neonBlockRushWeeklyLeaderboard: function neonBlockRushWeeklyLeaderboard(data) {
    return request(COMMON_BASE_URL + subDomain + '/neonBlockRush/weeklyLeaderboard', false, 'post', data);
  }
};

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module used 'module' so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__(954);
/******/ 	module.exports = __webpack_exports__;
/******/ 	
/******/ })()
;