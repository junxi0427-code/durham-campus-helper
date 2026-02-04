Page({
  goList() {
    wx.switchTab({ url: '/pages/list/index' });
  },

  goFav() {
    wx.switchTab({ url: '/pages/fav/index' });
  },

  goFeedback() {
    wx.switchTab({ url: '/pages/feedback/index' });
  }
});
