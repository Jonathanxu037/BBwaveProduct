/* 原型修改标注数据：「运营需求确认」页据此在原型上标出各版本改过的地方，并显示版本号角标。
   只记录「页面」类修改：前台、后台页面上看得到的控件、文案、布局、交互。
   逻辑层修改（判定规则、接口、数据口径）不记在这里，只在 PRD 里标注；误写 type: "逻辑" 的条目也不会显示。
   首版 v1.0 不做标注。每新增一个需求版本，把这个版本对原型页面的修改逐条加进来，格式：
   {
     ver: "v1.1",                                        // 需求版本号，和 PRD 需求版本管理表一致
     date: "2026-10-12",                                 // 版本日期
     page: "prototype/admin/Google Play上架专项-引导下载.html",   // 原型页面路径，和 nav-data.js 一致
     view: "new",                                        // 修改所在视图（页面没有视图时不写）
     target: "[data-ch='xx-field']",                   // 被修改的元素，CSS 选择器；建议在原型元素上加 data-ch 属性
     title: "XX 下拉",                               // 修改的内容项名称
     items: ["选项名称由「旧名称」改为「新名称」"]    // 这个版本改了什么，一行一条，写清改前和改后
   }
   同一个元素在多个版本都改过时，每个版本各写一条；原型上只显示最新版本的角标，点开可看到更早的修改。 */
window.PROTO_CHANGES = [
  /* ===== 前台：prototype/front/Google Play上架专项-活动触发页.html ===== */
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-switch']", title: "「换包」弹窗（A）",
    items: ["新增：后台「使用端」勾选的非谷歌包端登录后弹出，标题「换用 Google Play 版 App」，正文「用 Google Play 版 App 登录，可砸 1 次金蛋。」，按钮「去 Google Play」，右上角 ×", "标题和正文按后台「旧版弹窗文案模板」显示；每个账号每天最多弹 1 次"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-used']", title: "「已领提示」弹窗",
    items: ["新增：已在谷歌包砸过本活动金蛋的账号，在勾选的非谷歌包端登录时弹出，标题「请用 Google Play 版 App 登录」，无正文，按钮「去 Google Play」，右上角 ×", "文案固定，不在后台配置；不提奖励"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-claim']", title: "「领取提醒」弹窗",
    items: ["新增：谷歌包登录后，符合条件的账号先弹出，标题「获得 1 次砸金蛋机会」，按钮「领取」，右上角 ×", "点「领取」后提示「领取成功」并打开砸金蛋弹窗；点 × 关闭的，本次登录不再弹，下次登录再弹"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-smash']", title: "砸金蛋弹窗（B）",
    items: ["新增：点「领取」后弹出，三颗蛋选一颗，每个账号只能砸 1 次；已点「领取」但未砸就关闭的，领取有效期内下次谷歌包登录直接弹出", "砸蛋玩法、陪衬蛋展示金额、到账和打码沿用现网砸金蛋"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-toast']", title: "轻提示",
    items: ["新增：点领取提醒的「领取」后提示「领取成功」", "新增：官网下载端等原生端点「去 Google Play」打不开 Google Play 时提示「无法打开 Google Play。」；H5 / PWA 用网页链接打开，不判断成败、不出此提示"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/front/Google Play上架专项-活动触发页.html", target: "[data-ch='gp-home-note']", title: "活动到期场景",
    items: ["新增：活动到期后，换包弹窗、已领提示和领取提醒都不再弹出", "已点「领取」、仍在领取有效期内未砸的，下次谷歌包登录仍直接弹砸金蛋，领取有效期满后不再弹"] },
  /* ===== 后台：prototype/admin/Google Play上架专项-砸金蛋任务配置.html ===== */
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-list-switch']", title: "活动列表「活动开关」列",
    items: ["新增列「活动开关」：每行一个开关，点击立即生效；常规活动对应配置页「活动状态」，引导谷歌下载活动对应「活动开关」", "同一时间只能开启 1 个引导谷歌下载活动，再开启第二个时拦下"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-list-del']", title: "活动列表操作「删除」",
    items: ["操作列新增「删除」（红字）：已关闭的活动弹出确认后删除；开启中的活动提示先关闭"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-cat']", title: "活动类别 下拉",
    items: ["基础信息新增「活动类别」下拉，选项「常规」「引导谷歌下载」；选「常规」沿用现网，选「引导谷歌下载」时下方切换为本类别设置项", "已创建的活动类别不能修改"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-on']", title: "活动开关 单选",
    items: ["类别为「引导谷歌下载」时，「活动状态」改为「活动开关」（开启 / 关闭，默认关闭）", "活动开关首次开启的时间会被记录，之后关闭再开启不变"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-tpl']", title: "旧版弹窗文案模板",
    items: ["新增标题（EN，最多 40 个字符）和正文（EN，最多 120 个字符，可用占位符 {count}），带实时预览；按钮「Go to Google Play」固定、不可配置", "修改模板后由产品按文案红线复核，复核后再打开活动开关"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-claimdays']", title: "领取有效期",
    items: ["新增「领取有效期」输入框，整数 1～365 天，默认 3", "从账号第一次用谷歌包登录达成起算，有效期内未砸的下次登录再弹，满期后不再弹"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-gate']", title: "准入门槛",
    items: ["准入门槛沿用现网进入门槛（有无 KYC、有无首充、有无首投、累计充值次数和金额、累计投注金额、连续投注天数、连续登录天数）", "新增固定条件「非谷歌包 APP 端登录过」（开启、不可取消）：账号在官网下载包、厂商渠道包、iOS 包任一端登录过"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-join']", title: "参加门槛",
    items: ["新增「使用端」多选（H5端、PWA端、vivo端、OPPO端、小米端、华为端、Tecno / Infinix端、官网下载端），至少勾选 1 个；谷歌包固定参与", "新增「手机尾号命中」0～9 多选，默认全选，至少选 1 个", "新增「名单微调」白名单、黑名单：支持输入和 .csv / .txt 批量导入"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-tasktype']", title: "任务类型 下拉",
    items: ["任务类型新增选项「指定下载」；引导谷歌下载活动只能配 1 个任务，类型固定为「指定下载 · 谷歌包」"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-dl']", title: "指定下载包",
    items: ["任务类型为「指定下载」时新增「指定下载包」多选（谷歌包、苹果商店包、官方最新包），至少勾选 1 项，默认谷歌包；引导谷歌下载活动只勾谷歌包，谷歌包弹出的砸金蛋按该任务的奖励发放"] },
  { ver: "v1.1", date: "2026-12-16", page: "prototype/admin/Google Play上架专项-砸金蛋任务配置.html", target: "[data-ch='gp-report']", title: "数据报表「换包转化」",
    items: ["类别为「引导谷歌下载」时，数据报表最上方新增「换包转化」：换包弹窗弹出人数、点「去 Google Play」人数（点击率）、看过换包弹窗后首次用谷歌包登录人数（换包率）、其中已砸蛋人数（砸蛋率）、已领提示弹出人数"] }
];
