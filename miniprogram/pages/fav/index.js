const places = require('../../data/places.js');

Page({
  data: { list: [] },

  onShow() {
    this.loadFavs();
  },

  async loadFavs() {
    wx.showLoading({ title: '加载中...' });
    try {
      const res = await wx.cloud.callFunction({ name: 'favList' });
      const favs = (res.result && res.result.data) || [];
      const list = favs
        .map(f => places.find(p => p.id === f.placeId))
        .filter(Boolean);
      this.setData({ list });
    } catch (e) {
      console.error(e);
      wx.showToast({ title: '加载失败', icon: 'none' });
    } finally {
      wx.hideLoading();
    }
  },
  async removeFav(e) {
    const placeId = e.currentTarget.dataset.id;
    wx.showLoading({ title: '处理中...' });
  
    try {
      await wx.cloud.callFunction({ name: 'favRemove', data: { placeId } });
      wx.showToast({ title: '已取消', icon: 'none' });
      await this.loadFavs(); // 刷新列表
    } catch (err) {
      console.error(err);
      wx.showToast({ title: '失败', icon: 'none' });
    } finally {
      wx.hideLoading();
    }
  },


  goDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/index?placeId=${id}` });
  }
});