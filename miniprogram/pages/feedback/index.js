Page({
  data: {
    content: '',
    contact: '',
    submitting: false
  },

  onContent(e) {
    this.setData({ content: e.detail.value });
  },

  onContact(e) {
    this.setData({ contact: e.detail.value });
  },

  async submit() {
    const content = (this.data.content || '').trim();
    const contact = (this.data.contact || '').trim();

    if (!content) {
      wx.showToast({ title: '请先填写反馈内容', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    wx.showLoading({ title: '提交中...' });

    try {
      const res = await wx.cloud.callFunction({
        name: 'feedbackAdd',
        data: { content, contact }
      });

      console.log('feedbackAdd result:', res);

      const ok = res && res.result && res.result.code === 200;
      if (!ok) {
        wx.showToast({ title: '提交失败（看控制台）', icon: 'none' });
        return;
      }

      wx.showToast({ title: '已提交', icon: 'success' });
      this.setData({ content: '', contact: '' });
    } catch (e) {
      console.error(e);
      wx.showToast({ title: '提交异常（看控制台）', icon: 'none' });
    } finally {
      wx.hideLoading();
      this.setData({ submitting: false });
    }
  }
});