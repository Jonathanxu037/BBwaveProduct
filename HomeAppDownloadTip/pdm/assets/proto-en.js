/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。 */
window.PROTO_EN = {
  "下载 App，玩得更顺畅": "Smoother in the app",
  "下载": "Download",
  "登录": "Login",
  "注册并转盘": "Register & Spin",
  "游戏": "Games",
  "返回首页": "Back to Home",
  "关闭": "Close",
  "首页横幅（以现网为准）": "Home page banner (follows live site)",
  "首页其他内容以现网为准，本需求不改": "Rest of home page: same as live site",
  "Google Play 上的 789Games 下载页（示意，页面由 Google Play 提供）": "789Games page on Google Play (sample)",
  "PWA 引导页": "PWA guide",
  "添加 789Games 到主屏幕": "Add 789Games to Home Screen",
  "新站现有 PWA 引导页（示意，内容以现网为准，本需求不改）": "Existing PWA guide (sample, as live site)",};