/* 目录数据只维护这一份；路径相对于包根目录。复制模板后按本需求改写（见模板 README）。
   type：page = 前台页面，admin = 后台页面，doc = 文档。不要改成 JSON + fetch（本地双击打开会被拦截）。
   roles：除产品（pdm，能看所有页面）外，还有哪些角色能看；不写表示所有角色都能看。opr = 运营，dev = 开发，repo = 报告。
   需求不涉及前台或后台时，删掉对应的三级目录和原型文件；不涉及后台时删掉「后台操作手册」。 */
window.NAV_DATA = {
  role: "opr",   /* 发布站点的角色：运营 */
  title: "NDRP访问拦截与两站KYC同步（v1.1）", href: "index.html",
  api: "https://oc-feedback.jonathanxu037.workers.dev", oprKey: "opr-7e295e9a66a7f703410b6d0465a447d00dc311f40eb66150",   /* 云端存储接口和运营写入口令；用 .claude/tools/set_cloud_api.ps1 修改 */
  siteTag: "789Bingo&789Games",   /* 目录栏和产品密码页最上方的站点标识，按需求覆盖的站点选：三站都覆盖 "789Bingo & 789Games & 789Play"（& 两边必须有空格，目录栏才能折行，不会压住「隐藏」按钮）；两站都覆盖 "789Bingo&789Games"；只针对老站 "789Bingo"；只针对新站 "789Games"。新建需求时由 new_requirement.ps1 -Site 写入；不写时退回显示「789BINGO」（只为兼容旧包）（需求包框架规范第 3.2 节） */
  // brand: "【左侧目录栏标题，不写时自动取上面 title 去掉版本号】",   /* 目录栏顶部显示需求标题（需求包框架规范第 3.2 节） */
  showChanges: false,   /* 运营需求确认页是否显示原型修改标注（版本痕迹）：默认 false 不显示，需要时改成 true（需求包框架规范第 6.1 节） */
  roles: [],   /* 入口页「需求与原型中心」只有产品能看 */
  home: { opr: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", dev: "docs/NDRP访问拦截与两站KYC同步-需求要点.html", repo: "docs/NDRP访问拦截与两站KYC同步-需求开发PRD文档.html" },   /* 各角色打开后的默认页；产品是入口页 */
  children: [
    { title: "版本管理", href: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", bar: "#D8242F", children: [   /* 2026-12-12 改为版本目录结构（参照单一设备领取奖励限制） */
    { title: "本期适用版本", href: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", bar: "#1B7A4C", children: [
    { title: "v1.1版本", href: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", bar: "#E8C06A", children: [    { title: "原型页面", href: "prototype/front/NDRP访问拦截与两站KYC同步-访问受限弹窗.html", bar: "#D8242F", children: [
      { title: "前台页面", href: "prototype/front/NDRP访问拦截与两站KYC同步-访问受限弹窗.html", bar: "#3B82F6", children: [
        /* 「注册页」已废弃（2026-12-07 需求方取消），文件保留不删，不进目录 */
        /* 「登录页」原型已废弃（2026-12-07 需求方去掉），文件保留不删，不进目录；打开与登录拦截规则见 PRD 第 4 章 */
        /* 「KYC前姓名填写页」已废弃（运营反馈 2026-12-11 按精简方案不做），文件移到 _已废弃原型-不发布，不进目录 */
        /* 「KYC结束页」原型已废弃（2026-12-08 需求方去掉），文件保留不删，不进目录；规则见 PRD 第 6 章 */
        { title: "访问受限弹窗", href: "prototype/front/NDRP访问拦截与两站KYC同步-访问受限弹窗.html", type: "page" }
      ]},
      { title: "后台页面", href: "prototype/admin/NDRP访问拦截与两站KYC同步-后台KYC配置页.html", bar: "#8C6EDC", children: [
        { title: "后台KYC配置页", href: "prototype/admin/NDRP访问拦截与两站KYC同步-后台KYC配置页.html", type: "admin" },
        { title: "后台NDRP名单管理页", href: "prototype/admin/NDRP访问拦截与两站KYC同步-后台NDRP名单管理页.html", type: "admin" }
        /* 「后台会员详情页」已废弃（运营反馈 2026-12-11 按精简方案不做），文件移到 _已废弃原型-不发布，不进目录 */
      ]}
    ]},
    { title: "文档资料", href: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", bar: "#2E9A58", children: [
      { title: "后台操作手册", href: "docs/NDRP访问拦截与两站KYC同步-后台操作手册.html", type: "doc", roles: ["opr"] },
      { title: "客服QA", href: "docs/NDRP访问拦截与两站KYC同步-客服QA.html", type: "doc", roles: ["opr"] },
      { title: "需求修改总结", href: "docs/NDRP访问拦截与两站KYC同步-需求修改总结.html", type: "doc", roles: ["opr"] },
      { title: "运营需求确认", href: "docs/NDRP访问拦截与两站KYC同步-运营需求确认.html", type: "doc", roles: ["opr"] },
      { title: "文案确认", href: "docs/NDRP访问拦截与两站KYC同步-文案确认.html", type: "doc", roles: ["opr"] }
    ]}
    ]}
    ]},
    { title: "历史版本", href: "docs/v1.0/NDRP访问拦截与两站KYC同步-需求开发PRD文档.html", bar: "#9AA0A6", roles: [], children: [   /* 2026-12-12 需求方要求：运营反馈改版前的 v1.0 封存于此，只给产品 */
    ]}    ]}
  ]
};
window.PROTO_LANG = "en";   /* 发布站点的前台原型画面显示英文（assets/proto-en.js，需求包框架规范第 4 节「原型语言」） */
window.PROTO_PUBLISH = true;   /* 发布站点的后台原型只显示运营操作的页面，规则批注、模拟面板、需求说明不显示（需求包框架规范第 4 节） */
