App({
  onLaunch() {
    if (!wx.cloud) return;
    wx.cloud.init({
      env: 'cloud1-1ggju90tbdeec217', // 你截图里的环境ID（建议直接填这个）
      traceUser: true
    });
  }
});