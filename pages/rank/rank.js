Page({
  data: {
    activeTab: "总分",
    tabs: [
      { name: "总分" },
      { name: "选择题" },
      { name: "填空题" },
      { name: "判断题" },
      { name: "分析计算题" }
    ],
    students: [
      { id: "s4", name: "陈同学", score: 89 },
      { id: "s5", name: "陆同学", score: 85 },
      { id: "s6", name: "刘同学", score: 82 }
    ]
  },

  switchTab(event) {
    this.setData({ activeTab: event.currentTarget.dataset.name });
  }
});
