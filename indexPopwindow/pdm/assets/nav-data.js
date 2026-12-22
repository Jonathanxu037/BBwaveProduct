/* 目录数据只维护这一份；路径相对于包根目录。复制模板后按本需求改写（见模板 README）。
   type：page = 前台页面，admin = 后台页面，doc = 文档。不要改成 JSON + fetch（本地双击打开会被拦截）。
   roles：除产品（pdm，能看所有页面）外，还有哪些角色能看；不写表示所有角色都能看。opr = 运营，dev = 开发，repo = 报告。
   需求不涉及前台或后台时，删掉对应的三级目录和原型文件；不涉及后台时删掉「后台操作手册」。 */
window.NAV_DATA = {
  role: "pdm",   /* 发布站点的角色：产品 */
  title: "平台首页配置（v1.0）", href: "index.html",
  api: "https://oc-feedback.jonathanxu037.workers.dev", oprKey: "opr-7e295e9a66a7f703410b6d0465a447d00dc311f40eb66150",   /* 云端存储接口和运营写入口令；用 .claude/tools/set_cloud_api.ps1 修改 */
  gate: { salt: "5f202a3109204c31149af70c1e39d0f7", hash: "8235a12748d17c8d8bf9661c8708d27a28b080b4738427d22272cb51dbb63faf" },   /* 产品入口密码（只存哈希，不存明文）；用 .claude/tools/set_pdm_password.ps1 修改 */
  siteTag: "789Bingo&789Games",   /* 目录栏和产品密码页最上方的站点标识，按需求覆盖的站点选：三站都覆盖 "789Bingo & 789Games & 789Play"（& 两边必须有空格，目录栏才能折行，不会压住「隐藏」按钮）；两站都覆盖 "789Bingo&789Games"；只针对老站 "789Bingo"；只针对新站 "789Games"。新建需求时由 new_requirement.ps1 -Site 写入；不写时退回显示「789BINGO」（只为兼容旧包）（需求包框架规范第 3.2 节） */
  // brand: "【左侧目录栏标题，不写时自动取上面 title 去掉版本号】",   /* 目录栏顶部显示需求标题（需求包框架规范第 3.2 节） */
  showChanges: false,   /* 运营需求确认页是否显示原型修改标注（版本痕迹）：默认 false 不显示，需要时改成 true（需求包框架规范第 6.1 节） */
  roles: [],   /* 入口页「需求与原型中心」只有产品能看 */
  home: { opr: "docs/平台首页配置-需求修改总结.html", dev: "docs/平台首页配置-需求要点.html", repo: "docs/平台首页配置-需求开发PRD文档.html" },   /* 各角色打开后的默认页；产品是入口页 */
  children: [
    { title: "原型页面", href: "prototype/admin/平台首页配置-后台首页配置.html", bar: "#D8242F", children: [
      { title: "后台页面", href: "prototype/admin/平台首页配置-后台首页配置.html", bar: "#8C6EDC", children: [
        { title: "后台首页配置", href: "prototype/admin/平台首页配置-后台首页配置.html", type: "admin", children: [
          { title: "首页样式", href: "prototype/admin/平台首页配置-后台首页配置.html#style", children: [
            { title: "基础信息配置", href: "prototype/admin/平台首页配置-后台首页配置.html#style-basic" },
            { title: "首页布局", href: "prototype/admin/平台首页配置-后台首页配置.html#style-layout" },
            { title: "页面皮肤", href: "prototype/admin/平台首页配置-后台首页配置.html#style-skin" }
          ]},
          { title: "楼层管理", href: "prototype/admin/平台首页配置-后台首页配置.html#list" }
        ]},
        { title: "后台弹窗管理", href: "prototype/admin/平台首页配置-后台弹窗管理.html", type: "admin" },
        { title: "后台活动按钮跳转", href: "prototype/admin/平台首页配置-后台活动按钮跳转.html", type: "admin" },
        { title: "后台其他菜单改动", href: "prototype/admin/平台首页配置-后台其他菜单改动.html", type: "admin" }
      ]},
      { title: "前台页面", href: "prototype/front/平台首页配置-Home弹窗队列.html", bar: "#3B82F6", children: [
        { title: "Home弹窗队列", href: "prototype/front/平台首页配置-Home弹窗队列.html", type: "page" }
      ]}
    ]},
    { title: "文档资料", href: "docs/平台首页配置-需求要点.html", bar: "#2E9A58", children: [
      { title: "需求要点", href: "docs/平台首页配置-需求要点.html", type: "doc", roles: ["dev"] },
      { title: "需求开发PRD文档", href: "docs/平台首页配置-需求开发PRD文档.html", type: "doc", roles: ["dev", "repo"], children: [
        { title: "版本与目录", href: "docs/平台首页配置-需求开发PRD文档.html#ver" },
        { title: "0. 本迭代范围", href: "docs/平台首页配置-需求开发PRD文档.html#c0" },
        { title: "1. 项目概述", href: "docs/平台首页配置-需求开发PRD文档.html#c1" },
        { title: "2. 整体业务流程", href: "docs/平台首页配置-需求开发PRD文档.html#c2" },
        { title: "3. 业务规则", href: "docs/平台首页配置-需求开发PRD文档.html#c3" },
        { title: "4. 前台页面一：首页及全站样式", href: "docs/平台首页配置-需求开发PRD文档.html#c4" },
        { title: "5. 前台页面二：首页弹窗队列与按钮跳转", href: "docs/平台首页配置-需求开发PRD文档.html#c5" },
        { title: "6. 运营后台需求", href: "docs/平台首页配置-需求开发PRD文档.html#c6" },
        { title: "7. 数据埋点", href: "docs/平台首页配置-需求开发PRD文档.html#c7" },
        { title: "8. 接口与异常", href: "docs/平台首页配置-需求开发PRD文档.html#c8" },
        { title: "9. 验收标准", href: "docs/平台首页配置-需求开发PRD文档.html#c9" },
        { title: "10. 上线方式", href: "docs/平台首页配置-需求开发PRD文档.html#c10" },
        { title: "11. 风险与依赖", href: "docs/平台首页配置-需求开发PRD文档.html#c11" },
        { title: "12. 待确认事项", href: "docs/平台首页配置-需求开发PRD文档.html#c12" },   /* 待确认事项全部确认、PRD 删掉这一章时，这一项一并删掉，后面的章号同步前移 */
        { title: "13. 各角色协作 Tips", href: "docs/平台首页配置-需求开发PRD文档.html#c13" },
        { title: "附录 A 评审清单核对", href: "docs/平台首页配置-需求开发PRD文档.html#appA" },
        { title: "附录 B 原型对照表", href: "docs/平台首页配置-需求开发PRD文档.html#appB" },
        { title: "附录 C 前台文案中英对照", href: "docs/平台首页配置-需求开发PRD文档.html#appC" },
        { title: "附录 D 页面控件说明", href: "docs/平台首页配置-需求开发PRD文档.html#appD" }
      ]},
      { title: "开发自查清单", href: "docs/平台首页配置-开发自查清单.html", type: "doc", roles: ["dev"] },
      { title: "设计说明", href: "docs/平台首页配置-设计说明.html", type: "doc", roles: ["dev"] },   /* 给 UI 设计看，中英双语（需求包框架规范第 6.5 节） */
      { title: "测试说明", href: "docs/平台首页配置-测试说明.html", type: "doc", roles: ["dev"] },   /* 给测试看，中英双语（需求包框架规范第 6.5 节） */
      { title: "后台操作手册", href: "docs/平台首页配置-后台操作手册.html", type: "doc", roles: ["opr"] },
      { title: "客服 QA", href: "docs/平台首页配置-客服QA.html", type: "doc", roles: ["opr"] },
      { title: "需求修改总结", href: "docs/平台首页配置-需求修改总结.html", type: "doc", roles: ["opr"] },
      { title: "运营需求确认", href: "docs/平台首页配置-运营需求确认.html", type: "doc", roles: ["opr"] },
      { title: "文案确认", href: "docs/平台首页配置-文案确认.html", type: "doc", roles: ["opr"] }
    ]}
  ]
};
window.PROTO_LANG = "en";   /* 发布站点的前台原型画面显示英文（assets/proto-en.js，需求包框架规范第 4 节「原型语言」） */
window.PROTO_PUBLISH = true;   /* 发布站点的后台原型只显示运营操作的页面，规则批注、模拟面板、需求说明不显示（需求包框架规范第 4 节） */
