const places = require('../../data/places.js');

Page({
  data: { place: {}, isFav: false },

  async onLoad(options) {
    const placeId = options.placeId;
    const place = places.find(p => p.id === placeId) || {};
    this.setData({ place });

    // 拉取收藏列表判断当前是否已收藏（MVP 做法，够用）
    await this.refreshFavState(placeId);
  },

  async refreshFavState(placeId) {
    try {
      const res = await wx.cloud.callFunction({ name: 'favHas', data: { placeId } });
      const isFav = !!(res.result && res.result.data && res.result.data.isFav);
      this.setData({ isFav });
    } catch (e) {
      console.error(e);
    }
  },

  async toggleFav() {
    const placeId = this.data.place.id;
    wx.showLoading({ title: '处理中...' });

    try {
      if (this.data.isFav) {
        await wx.cloud.callFunction({ name: 'favRemove', data: { placeId } });
        this.setData({ isFav: false });
        wx.showToast({ title: '已取消收藏', icon: 'none' });
      } else {
        await wx.cloud.callFunction({ name: 'favAdd', data: { placeId } });
        this.setData({ isFav: true });
        wx.showToast({ title: '已收藏', icon: 'success' });
      }
    } catch (e) {
      console.error(e);
      wx.showToast({ title: '失败，看控制台', icon: 'none' });
    } finally {
      wx.hideLoading();
    }
  }
});