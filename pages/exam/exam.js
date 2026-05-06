Page({
  data: {
    countdown: "02:59:48"
  },

  goSubmit() {
    wx.navigateTo({ url: "/pages/submit/submit" });
  }
});
