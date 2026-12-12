/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。 */
window.PROTO_EN = {
  // "【中文文案】": "【English copy】",
  /* 通用 */
  "手机画面": "Phone screen",
  "返回": "Back",
  /* 原「注册页」条目已删除（2026-12-07 需求方取消注册改动，注册页已废弃、不进目录） */
  /* 登录页（沿用线上） */
  "登录": "Login",
  "忘记密码": "Forgot Password",
  "注册": "Register",
  "手机号": "Mobile Number",
  "密码": "Password",
  /* 原「KYC前姓名填写页」条目已移除（2026-12-12 运营反馈改版，整页移出需求包，不再显示）：填写本人姓名 / Enter Your Full Name、请与身份证件上的姓名一致、名、中间名、姓、请输入名、没有中间名可不填、请输入姓、下一步、身份认证。
     原 KYC结束页的「提交」「网络异常，请稍后重试」「首页」已随页面去掉删除（2026-12-08 页面去掉，2026-12-09 删除对照） */
  /* 历史版本 v1.0「KYC前姓名填写页」仍随历史版本发布（只给产品看），打包时恢复以下对照（2026-12-12） */
  "身份认证": "Verify Identity",
  "填写本人姓名": "Enter Your Full Name",
  "请与身份证件上的姓名一致": "Must match the name on your ID",
  "名": "First Name",
  "中间名": "Middle Name",
  "没有中间名可不填": "Leave blank if none",
  "姓": "Last Name",
  "请输入名": "Enter first name",
  "请输入姓": "Enter last name",
  "下一步": "Next",
  /* 访问受限弹窗 789Bingo 版占位（以弹窗设计稿为准，PRD N27、Q2） */
  "789Bingo 客服电话（待老站设计稿）": "789Bingo CS phone (TBD)（示意）",
  "789Bingo 客服邮箱（待老站设计稿）": "789Bingo CS email (TBD)（示意）",
  /* 访问受限弹窗 · 点 OK / × 后的退出说明（手机画面 #exitTxt，按「端」切换；2026-12-09 P09 改句，打包第 ⑤ 步定稿。
     注意：#exitTxt 带 ui-reqnote（需求说明块），proto.js 不翻译该类，发布站点这 3 句仍显示中文；这里的英文供 PRD 附录 C 对照） */
  "点 OK 或 × 后：已退出本站登录态，按端退出或停留在弹窗。": "After OK or ×: Logged out of this site. Closes or stays on the pop-up, by platform.",
  "Android：弹出时已退出本站登录态，点 OK 或 × 后直接关闭 APP。": "Android: Logged out when the pop-up appears. Tap OK or × to close the app.",
  "H5、PC、PWA：弹出时已退出本站登录态，点 OK 或 × 后直接关闭页面；浏览器不允许网页关闭页面时，系统限制无法关闭，停留在弹窗。小程序返回宿主 App 或关闭。": "H5, PC, PWA: Logged out when the pop-up appears. Tap OK or × to close the page; if the browser blocks this, the pop-up stays. Mini programs return to the host app or close."
};