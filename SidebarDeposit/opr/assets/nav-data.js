/* 目录数据只维护这一份；路径相对于包根目录。复制模板后按本需求改写（见模板 README）。
   type：page = 前台页面，admin = 后台页面，doc = 文档。不要改成 JSON + fetch（本地双击打开会被拦截）。
   roles：除产品（pdm，能看所有页面）外，还有哪些角色能看；不写表示所有角色都能看。opr = 运营，dev = 开发，repo = 报告。
   需求不涉及前台或后台时，删掉对应的三级目录和原型文件；不涉及后台时删掉「后台操作手册」。 */
window.NAV_DATA = {
  role: "opr",   /* 发布站点的角色：运营 */
  title: "游戏快捷侧边栏（v1.2）", href: "index.html",
  api: "https://oc-feedback.jonathanxu037.workers.dev", oprKey: "opr-7e295e9a66a7f703410b6d0465a447d00dc311f40eb66150",   /* 云端存储接口和运营写入口令；用 .claude/tools/set_cloud_api.ps1 修改 */
  roles: [],   /* 入口页「需求与原型中心」只有产品能看 */
  showChanges: false,   /* 运营需求确认页是否显示原型修改标注（版本痕迹）：默认 false 不显示，需要时改成 true（需求包框架规范第 6.1 节） */
  home: { opr: "docs/游戏快捷侧边栏-需求修改总结.html", dev: "docs/游戏快捷侧边栏-需求要点.html", repo: "docs/游戏快捷侧边栏-需求开发PRD文档.html" },   /* 各角色打开后的默认页；产品是入口页 */
  children: [
    { title: "原型页面", href: "prototype/front/游戏快捷侧边栏-游戏页快捷侧边栏.html", bar: "#D8242F", children: [
      { title: "前台页面", href: "prototype/front/游戏快捷侧边栏-游戏页快捷侧边栏.html", bar: "#3B82F6", children: [
        { title: "游戏页快捷侧边栏", href: "prototype/front/游戏快捷侧边栏-游戏页快捷侧边栏.html", type: "page" },
        { title: "游戏内充值弹窗", href: "prototype/front/游戏快捷侧边栏-游戏内充值弹窗.html", type: "page" }
      ]},
      { title: "后台页面", href: "prototype/admin/游戏快捷侧边栏-后台游戏快捷侧边栏管理.html", bar: "#8C6EDC", children: [
        { title: "后台游戏快捷侧边栏管理", href: "prototype/admin/游戏快捷侧边栏-后台游戏快捷侧边栏管理.html", type: "admin" }
      ]}
    ]},
    { title: "文档资料", href: "docs/游戏快捷侧边栏-需求修改总结.html", bar: "#2E9A58", children: [
      { title: "后台操作手册", href: "docs/游戏快捷侧边栏-后台操作手册.html", type: "doc", roles: ["opr"] },
      { title: "客服 QA", href: "docs/游戏快捷侧边栏-客服QA.html", type: "doc", roles: ["opr"] },
      { title: "需求修改总结", href: "docs/游戏快捷侧边栏-需求修改总结.html", type: "doc", roles: ["opr"] },
      { title: "运营需求确认", href: "docs/游戏快捷侧边栏-运营需求确认.html", type: "doc", roles: ["opr"] },
      { title: "文案确认", href: "docs/游戏快捷侧边栏-文案确认.html", type: "doc", roles: ["opr"] }
    ]}
  ]
};
window.PROTO_LANG = "en";   /* 发布站点的前台原型画面显示英文（assets/proto-en.js，需求包框架规范第 4 节「原型语言」） */
window.PROTO_PUBLISH = true;   /* 发布站点的后台原型只显示运营操作的页面，规则批注、模拟面板、需求说明不显示（需求包框架规范第 4 节） */
