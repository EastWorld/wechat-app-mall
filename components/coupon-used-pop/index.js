// 口令已兑换（接口 code == 40002）时，展示该口令兑换出的优惠券使用情况
Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    },
    // 接口返回的 data
    coupon: {
      type: Object,
      value: null
    },
    // 接口返回的 msg
    msg: {
      type: String,
      value: ''
    }
  },
  methods: {
    close() {
      this.triggerEvent('close')
    }
  }
})
