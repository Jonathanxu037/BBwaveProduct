/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。
   本需求英文取自 UI 设计稿（已定的对外文案）。 */
window.PROTO_EN = {
  /* —— 通用：说明、活动规则链接、活动规则弹窗 —— */
  "充值、投注和领奖都需在 789Bingo APP 内完成。": "Deposits, bets and reward claims must all be completed in the 789Bingo APP.",
  "活动规则 ›": "Activity Rules ›",
  "活动规则": "Activity Rules",
  "活动期间登录 789Bingo 官方 APP（Android / iPhone）。": "Log in to the official 789Bingo APP (Android / iPhone) during the promotion period.",
  "完成 KYC 认证。": "Complete KYC verification.",
  "在 APP 内累计充值至少 ₱1,000。": "Deposit a total of at least ₱1,000 in the APP.",
  "在 APP 内 Slot 游戏累计有效投注至少 ₱5,000。": "Place a total of at least ₱5,000 in valid bets on Slot games in the APP.",
  "满足全部条件后，在 APP 领奖弹窗领取 ₱188。": "When all conditions are met, claim ₱188 in the APP reward pop-up.",
  "只统计 APP 内的充值和投注，网站、PWA、PC 端的充值和投注不计入。": "Only deposits and bets made in the APP count. Deposits and bets on the website, PWA or PC do not count.",
  "每位用户限领 1 次，KYC、手机号或设备相关联的账号视为同一用户。": "Each user can claim this reward only once. Accounts linked by KYC, phone number or device are treated as the same user.",
  "本活动最终解释权归 789Bingo 所有。": "789Bingo reserves the right of final interpretation of this promotion.",
  "确定": "OK",
  "关闭": "Close",
  "返回": "Back",
  "登录": "Login",
  "注册": "Register & Spin Now",
  "打开菜单": "Open menu",
  "关闭菜单": "Close menu",
  "隐藏": "Hide",
  "APP 下载奖励活动": "APP Download Reward",
  "下载 APP 领 ₱188": "Download the APP, Get ₱188",

  /* —— H5：底部下载引导、侧边栏、全屏下载宣传页 —— */
  "查看活动详情": "View APP Download Reward",
  "查看详情 ›": "View Details ›",
  "今日不再显示": "Don't show again today",
  "领 ₱188": "Get ₱188",
  "立即下载": "Download Now",
  "Google Play 下载": "Get it on Google Play",
  "App Store 下载": "Download on the App Store",
  "正在下载 {p}…": "Downloading {p} ...",
  "正在打开 789Bingo APP…": "Opening 789Bingo APP ...",

  /* —— APP：横幅、登录页、领取弹窗 —— */
  "APP 下载奖励 ₱188": "APP Download Reward ₱188",
  "充值 ₱1,000 · Slot ₱5,000": "Deposit ₱1,000 · Slot ₱5,000",
  "打开 APP 下载奖励活动": "Open APP Download Reward",
  "关闭横幅": "Close banner",
  "手机号": "Mobile Number",
  "APP 登录": "APP Login",
  "KYC 认证": "KYC Verification",
  "APP 充值": "APP Deposit",
  "APP Slot 有效投注": "APP Slot Valid Bet",
  "已完成": "Completed",
  "去认证": "Verify Now",
  "去充值": "Deposit",
  "玩 Slot": "Play Slot",
  "奖励": "Reward",
  "进行中": "In Progress",
  "领取 ₱188": "Claim ₱188",
  "已领取": "Claimed",

  /* —— APP：领取中、领取成功、发奖失败、资格拦截 —— */
  "领取中…": "Claiming...",
  "奖励正在发放到你的钱包！": "Rewards are on the way to your wallet!",
  "+₱188 APP 奖励已领取 ₱188 恭喜！奖励已到账。": "+₱188 · APP Reward Claimed ₱188 · Congratulations! Your reward has been credited.",
  "跳过": "Skip",
  "抱歉，网络异常。": "Sorry, network error.",
  "奖励仍可领取。": "Your reward is still available.",
  "请重试。": "Please try again.",
  "重试": "Try Again",
  "请先完成 KYC 认证再领取奖励。": "Please complete KYC verification to claim this reward.",
  "该奖励已被关联账号领取。": "This reward has already been claimed by a linked account.",
  "暂时无法领取，请联系客服。": "Unable to claim at this time. Please contact Customer Service.",
  "抱歉，活动已结束，期待您下次参与。": "Sorry, the promotion has ended. We look forward to your participation next time."
};
