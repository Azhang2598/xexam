Page({
  data: {
    types: [
      { name: "选择题", score: 40 },
      { name: "填空题", score: 15 },
      { name: "判断题", score: 15 },
      { name: "分析计算题", score: 30 }
    ]
  },

  chooseImage() {
    wx.chooseImage({
      count: 3,
      sizeType: ["compressed"],
      sourceType: ["camera", "album"],
      success: () => wx.showToast({ title: "已选择图片", icon: "success" })
    });
  },

  submitPaper() {
    wx.showModal({
      title: "提交成功",
      content: "答卷已提交，等待管理员审核。",
      showCancel: false
    });
  }
});
