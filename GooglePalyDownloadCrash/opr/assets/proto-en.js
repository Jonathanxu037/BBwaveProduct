/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。
   本表英文已定稿；仍带「(placeholder)」的只有沿用现网砸金蛋、待核对现网英文的文字。数量为 1 时英文名词用单数（1 Golden Egg）。v1.0 的对照表在 assets/v1.0/proto-en.js。 */
window.PROTO_EN = {
  /* ---------- 通用 ---------- */
  "返回": "Back",
  "关闭": "Close",

  /* ---------- 引导谷歌下载弹窗（v1.1）：Google Play 商店详情页（演示，以上架为准）；App 名称「789（演示）」由下方「{e}（演示）」显示为「789 (demo)」 ---------- */
  "安装": "Install",
  "开发者名称（以上架为准）": "Developer name (per final listing)",
  "内容分级（以上架为准）": "Content rating (per final listing)",
  "仅限菲律宾": "Philippines only",
  "关于此应用": "About this app",
  "应用简介和负责任博彩信息（以上架为准）": "App description and Responsible Gaming info (per final listing)",

  /* ---------- 引导谷歌下载弹窗（v1.1）：首页占位与端名标签 ---------- */
  "首页横幅（沿用现网）": "Home banner (existing)",
  "游戏": "Game",
  "其他内容（沿用现网）": "Other content (existing)",
  "{e}（演示）": "{e} (demo)",
  "官网下载端": "Official Website APK",
  "谷歌包": "Google Play App",
  "H5端": "H5",
  "PWA端": "PWA",
  "vivo端": "vivo",
  "OPPO端": "OPPO",
  "小米端": "Xiaomi",
  "华为端": "Huawei",
  "Tecno / Infinix端": "Tecno / Infinix",
  "iOS App / iOS 网页": "iOS App / iOS Web",
  "电脑网页": "Desktop Web",
  "（演示：领取提醒已关闭，本次登录不再弹）": "(Demo: reminder closed; it won't show again this login)",

  /* ---------- 引导谷歌下载弹窗（v1.1）：A 换包弹窗、已领提示 ---------- */
  "换用 Google Play 版 App": "Switch to Our App on Google Play",
  "用 Google Play 版 App 登录，可砸": "Log in on our App from Google Play to smash",
  "{n} 次金蛋": "{n} Golden Egg",
  "。": ".",
  "去 Google Play": "Go to Google Play",
  "请用 Google Play 版 App 登录": "Log in on Our App from Google Play",
  "无法打开 Google Play。": "Unable to open Google Play.",

  /* ---------- 引导谷歌下载弹窗（v1.1）：领取提醒（谷歌包，点「领取」后打开 B；待定稿条目见 copy-items.js T15） ---------- */
  "获得 1 次砸金蛋机会": "You Have 1 Golden Egg to Smash",
  "领取": "Claim",
  "领取成功": "Claimed",

  /* ---------- 引导谷歌下载弹窗（v1.1）：B 砸金蛋（沿用现网，英文待核对现网） ---------- */
  "选一颗金蛋": "Pick a Golden Egg (placeholder)",
  "金蛋 {n}": "Golden Egg {n}",
  "获得 ₱{n}（示意）": "You got ₱{n} (placeholder)",
  "确定": "OK",

  "（演示：H5端、PWA端用 Google Play 网页链接打开，不判断是否打开成功）": "(Demo: on H5 and PWA, the Google Play web link opens; no check whether it opened)",
};
