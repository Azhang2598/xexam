Page({
  data: {
    userRole: "student",
    auditStatus: "approved",
    unreadCount: 3,
    adminContact: "3026142497 / uuo-998",
    profile: {
      name: "张同学",
      major: "机械专硕",
      school: "目标院校待完善"
    },
    exams: [],
    showQuickUpload: false
  },

  onLoad() {
    this.refreshExams();
    this.timer = setInterval(() => this.refreshExams(), 1000);
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  refreshExams() {
    const now = Date.now();
    const raw = [
      {
        id: "mech-001",
        title: "机械原理全真模拟卷（一）",
        start: now + 4530000,
        end: now + 15330000
      },
      {
        id: "mech-002",
        title: "机械设计全真模拟卷（二）",
        start: now - 600000,
        end: now + 10788000
      },
      {
        id: "mech-003",
        title: "理论力学冲刺模考",
        start: now - 14400000,
        end: now - 3600000
      }
    ];

    const exams = raw.map((item) => {
      if (now < item.start) {
        return {
          ...item,
          statusText: "未开考",
          badgeClass: "yellow",
          timeText: "倒计时 " + this.formatDuration(item.start - now),
          buttonText: this.formatDuration(item.start - now) + " 后开放",
          disabled: true
        };
      }

      if (now > item.end) {
        return {
          ...item,
          statusText: "已截止",
          badgeClass: "blue",
          timeText: "已交卷 / 已截止",
          buttonText: "已截止",
          disabled: true
        };
      }

      return {
        ...item,
        statusText: "进行中",
        badgeClass: "green",
        timeText: "剩余 " + this.formatDuration(item.end - now),
        buttonText: "进入考场",
        disabled: false
      };
    });

    this.setData({
      exams,
      showQuickUpload: this.data.auditStatus === "approved" && exams.some((item) => item.statusText === "进行中")
    });
  },

  formatDuration(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  },

  handleLogin() {
    wx.showToast({ title: "已提交报名申请", icon: "success" });
    this.setData({ userRole: "student", auditStatus: "pending" });
  },

  enterExam(event) {
    wx.navigateTo({ url: `/pages/exam/exam?id=${event.currentTarget.dataset.id}` });
  },

  quickUpload() {
    wx.chooseImage({
      count: 4,
      sizeType: ["compressed"],
      sourceType: ["camera", "album"],
      success: () => wx.navigateTo({ url: "/pages/submit/submit" })
    });
  },

  goHistory() {
    wx.switchTab({ url: "/pages/history/history" });
  },

  goRank() {
    wx.switchTab({ url: "/pages/rank/rank" });
  },

  goAdmin() {
    wx.navigateTo({ url: "/pages/admin/admin" });
  },

  goAgreement() {
    wx.navigateTo({ url: "/pages/agreement/agreement" });
  },

  goPrivacy() {
    wx.navigateTo({ url: "/pages/privacy/privacy" });
  }
});
