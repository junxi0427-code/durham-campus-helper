const places = require('../../data/places.js');

Page({
  data: { list: [] },

  onLoad() {
    this.setData({ list: places });
  },

  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/index?placeId=${id}` });
  }
});