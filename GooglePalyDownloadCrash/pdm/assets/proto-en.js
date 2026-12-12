/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。
   本表英文已定稿；仍带「(placeholder)」的只有三类：运营待定的活动名称、按后台配置显示的演示值（游戏、单注、活动时间、流水倍数、关联活动名）、沿用现网待核对的提示。数量为 1 时英文名词用单数（1 spin、1 chance、1 egg）。 */
window.PROTO_EN = {
  /* ---------- 通用 ---------- */
  "返回": "Back",
  "关闭": "Close",
  "沿用现有": "Existing",

  /* ---------- 活动触发页：转盘弹窗与领取状态 ---------- */
  "新用户转盘（示意）": "New Player Wheel (placeholder)",
  "转": "Spin",
  "剩余次数：{n}": "Spins left: {n}",
  "本次获得 ₱{n}（示意）": "You got ₱{n} (placeholder)",
  "转盘次数已用完": "No spins left",
  "活动已结束": "Promotion ended",
  "活动暂停": "Promotion paused",
  "名额已发完": "No slots left",
  "去玩": "Play",
  "有效期至 {t}（GMT+8）": "Valid until {t} (GMT+8)",

  /* ---------- 活动触发页：合规提示 ---------- */
  "博彩不是谋生手段。": "Gambling is not a way to make a living.",
  /* ---------- 活动触发页：升级去向 ---------- */
  "789（示意）": "789 (placeholder)",
  "安装": "Install",
  "下载": "Download",
  "正在下载新版 App…": "Downloading the new App…",
  "安装完成": "Installed",

  /* ---------- 活动触发页：弹窗与提示 ---------- */
  "版本过旧，需要更新版本。": "Your App version is outdated. Please update.",
  "版本过旧": "Outdated Version",
  "升级后才能领取": "Update to claim.",
  "升级": "Update",
  "请在 Google Play 更新 App。": "Please update the App on Google Play.",
  "领取成功": "Claimed Successfully",
  "已到账 {p} 次转盘": "{p} spins credited",
  "暂时无法领取，请联系客服。": "Unable to claim now. Please contact Customer Service.",
  "已达投注限额": "Betting limit reached",
  "已达领取上限（示意）": "Claim limit reached (placeholder)",
  "网络异常，请重试。": "Network error. Please try again.",
  "本期已领取": "Already claimed for this period",
  "（演示：进入现有负责任博彩页面）": "(Demo: opens the existing Responsible Gaming page)",
  "（演示：进入现有 Rewards 页，本需求不改）": "(Demo: opens the existing Rewards page)",

  /* ---------- 首页：奖励待领取弹窗 ---------- */
  "首页": "Home",
  "奖励待领取": "Rewards to Claim",
  "{n} 次转盘待领取": "{n} spins to claim",
  "{n} 次砸金蛋待领取": "{n} Golden Egg chances to claim",
  "去领取": "Claim Now",
  "₱0.00（示意）": "₱0.00 (placeholder)",
  "热门": "Hot",
  "老虎机": "Slot",
  "真人": "Casino",
  "街机": "Arcade",
  "扑克": "Poker",
  "捕鱼": "Fishing",
  "活动 Banner（示意）": "Promo banner (placeholder)",
  "公告滚动条（沿用现有）": "Announcement ticker (existing)",
  "热门游戏": "Hot Games",
  "游戏名称（示意）": "Game name (placeholder)",
  "聊天": "Chat",
  "钱包": "Wallet",
  "我的": "Account",
  "底部导航": "Bottom navigation",

  /* ---------- 活动触发页：Google Play 商店详情页示意 ---------- */
  "开发者名称（以上架为准）": "Developer name (per final listing)",
  "内容分级（以上架为准）": "Content rating (per final listing)",
  "仅限菲律宾": "Philippines only",
  "关于此应用": "About this app",
  "应用简介和负责任博彩信息（以上架为准）": "App description and Responsible Gaming info (per final listing)",

  /* ---------- 活动触发页：砸金蛋 ---------- */
  "砸金蛋活动A（示意）": "Golden Egg Event A (placeholder)",
  "去砸金蛋": "Smash Eggs",
  "已到账 {p} 次砸金蛋": "{p} Golden Egg chances credited",

  /* ---------- 下载入口导向 ---------- */
  "安全下载官方 App": "Download the Official App safely (placeholder)",
  "下载页宣传图（沿用现有）": "Download page banner (existing)",
  "下载 App": "Download App",
  "商店页名称和素材以上架为准": "Store listing name and assets per final listing",
  "正在下载官方 App…": "Downloading the Official App…",
  "沿用现有 APK 下载和安装流程": "Existing APK download and install flow",
  "发现新版本": "New version available (placeholder)",
  "更新后体验更好": "Update for a better experience (placeholder)",
  "更新": "Update",
  "稍后": "Later",
  "H5 首页内容（沿用现有）": "H5 home content (existing)",
  "App 体验更好（沿用现有）": "Better on the App (existing)",
  "安装引导": "Install Guide",
  "首充成功，去 App 投注（沿用现有）": "First deposit done. Play on the App (existing)",
  "菜单": "Menu",
  "其他菜单（沿用现有）": "Other menu items (existing)",
  "个人中心": "Account",
  "个人中心内容（沿用现有）": "Account content (existing)",
  "官方线路包页面（沿用现有）": "Official App page (existing)",

  /* ---------- 活动触发页 · H5 / 网页（轻提示固定英文）和下载兜底 ---------- */
  "Warning 010: Please try again in the app": "Warning 010: Please try again in the app",
  "暂时无法打开，请稍后再试。": "Unable to open right now. Please try again later.",

  /* ---------- 份额单位（只有数字 + 单位的通用写法，必须放在表的最后，避免先匹配到更长的句子） ---------- */
  "{p} 次": "{p} Golden Egg chances",
};
