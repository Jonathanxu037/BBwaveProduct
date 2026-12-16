/* 待确认文案清单（所有需求通用，需求包框架规范第 6.4 节「文案确认」）。
   「文案确认」页自动列出两类文案给运营确认：
     ① 本文件里写的条目：PRD「未定文案清单」、短信 / push / 弹窗 / 后台提示等还没定稿或缺失的文案；
     ② assets/proto-en.js 英文对照表里英文带「（示意）」的条目（自动读取，不用在这里重复写）。
   写法：一行一条；id 用 T01、T02…（不改号，删了也不复用）；page 页面名称，place 页面里的位置，zh 中文，en 英文（没有写 ""），
         note 为什么待确认（缺失 / 示意 / 有歧义…）。可选：lang 语言（如「前台英文」「后台中文」），use 用途（如「短信」「弹窗」）。
   E 类条目（上面 ② 英文对照表里的条目）的「位置」列默认只显示「英文对照表」。想让它显示成「英文对照表 · <所在页面/模块>」，在本文件末尾的 window.COPY_EN_PAGES 里加一行（可选，没填仍显示「英文对照表」）：键是 proto-en.js 里的中文原文（完全一致），值是该文字用在哪个页面或模块，如 "领取成功弹窗"。
   多迭代需求包：每条加 iter 写所属迭代（"v1.0"、"v1.1"…，完整需求写 "完整需求" 或 "full"），各迭代的文案确认页只显示本迭代的条目；编号每个迭代从 T01 起，没写 iter 的条目所有迭代都显示。文案定稿后，把定稿内容写回 PRD 和 proto-en.js，再从这里删掉这条。 */
window.COPY_ITEMS = [
  /* v1.1 引导谷歌下载弹窗（v1.0 的清单在 assets/v1.0/copy-items.js，由 docs/v1.0 的文案确认页读取，互不影响） */
  { id: "T01", iter: "v1.1", page: "引导谷歌下载弹窗", place: "A「换包」弹窗 · 标题（后台「旧版弹窗文案模板」默认值，N44）", zh: "换用 Google Play 版 App", en: "Switch to Our App on Google Play", lang: "前台英文", use: "弹窗", note: "英文已改为「Our App on Google Play」叫法（旧叫法在英文里容易被理解成 Google 自己的商店 App）；请运营核对与商店页 App 名称不冲突；标题最多 40 个字符（当前 32 个）；待运营在文案确认页确认（打包按当前英文英文化）" },
  { id: "T02", iter: "v1.1", page: "引导谷歌下载弹窗", place: "A「换包」弹窗 · 正文（后台「旧版弹窗文案模板」默认值，N44）", zh: "用 Google Play 版 App 登录，可砸 {count} 次金蛋。", en: "Log in on our App from Google Play to smash {count} Golden Egg.", lang: "前台英文", use: "弹窗", note: "英文已改：动词统一为 smash（与平台术语表「Smash Eggs」、线上首页「Smash the Golden Egg」一致），介词改用「Log in on」（避免误解为用 Google 账号登录）；{count} 每个账号固定为 1，名词用单数；正文最多 120 个字符（含空格和占位符，当前 63 个）；不写金额（N62）；待运营在文案确认页确认（打包按当前英文英文化）" },
  { id: "T03", iter: "v1.1", page: "引导谷歌下载弹窗", place: "A「换包」弹窗、已领提示 · 按钮（固定文字，N56）", zh: "去 Google Play", en: "Go to Google Play", lang: "前台英文", use: "按钮", note: "待定稿（PRD 11.1）：上线时是否改用 Google 官方徽章（原样使用，不改颜色和比例）；用文字按钮时确认此英文" },
  { id: "T04", iter: "v1.1", page: "引导谷歌下载弹窗", place: "已领提示 · 标题（N57）", zh: "请用 Google Play 版 App 登录", en: "Log in on Our App from Google Play", lang: "前台英文", use: "弹窗", note: "待定稿（PRD 11.1）：英文已与 T01、T02 的「Our App on / from Google Play」叫法同步（34 个字符）；中文语气保持现状（已领提示是固定文案，不提奖励）" },
  { id: "T06", iter: "v1.1", page: "引导谷歌下载弹窗", place: "B 砸金蛋 · 砸开后的确认按钮（沿用现网）", zh: "确定", en: "OK", lang: "前台英文", use: "按钮", note: "沿用现网砸金蛋，待核对现网英文（PRD 11.1「B 砸金蛋」待核对现网英文）；B 的标题和结果文字见本页 E 类条目「选一颗金蛋」「获得 ₱{n}（示意）」" },

  { id: "T08", iter: "v1.1", page: "后台菜单（文档引用）", place: "【公告管理 › 消息通知配置】「不发送短信的金额区间」：PRD N65、测试说明 T125", zh: "消息通知配置", en: "Message Notification Settings", lang: "后台英文", use: "菜单名", note: "现网英文菜单名未查到（知识库未覆盖）；测试说明英文暂写 Message Notification Settings，请运营按现网后台英文核对；字段「不发送短信的金额区间」英文同步核对（测试说明暂写 Amount range with no SMS）" },
  { id: "T15", iter: "v1.1", page: "引导谷歌下载弹窗", place: "领取提醒（谷歌包登录后先弹，点「领取」后打开 B，PRD N58、11.1）", zh: "获得 1 次砸金蛋机会；领取；领取成功", en: "You Have 1 Golden Egg to Smash; Claim; Claimed", lang: "前台英文", use: "弹窗", note: "待定稿（PRD 11.1）：标题、按钮、轻提示三条；不写金额，不出现 download、install（N62）" },
  { id: "T13", iter: "v1.1", page: "砸金蛋活动配置（后台）", place: "新建活动第一次保存成功（PRD 5.2、11.1）", zh: "保存成功。下一步：在「任务配置」添加至少 1 个启用的任务，再到「奖励与库存」设置彩金预算，完成后即可开启活动。", en: "", lang: "后台中文", use: "提示", note: "待定稿（PRD 11.1 后台新增提示）" },
  { id: "T14", iter: "v1.1", page: "砸金蛋活动配置（后台）", place: "点「取消」或「‹ 返回活动列表」（PRD 11.1）", zh: "已取消，未保存的修改不生效", en: "", lang: "后台中文", use: "提示", note: "待定稿（PRD 11.1 后台新增提示）；现网已有同类提示时以现网为准" },
  { id: "T16", iter: "v1.1", page: "砸金蛋活动配置（后台）", place: "「指定下载」任务名称和说明（EN）的去向写法：苹果商店包、官方最新包（PRD N62、11.1）", zh: "用 App Store 版 App 登录；用官网最新版 App 登录", en: "Log in on our App from the App Store; Log in on our latest official App", lang: "前台英文", use: "提示", note: "待定稿（PRD 11.1）：英文由文案定稿；谷歌包任务仍只用「Log in on our App from Google Play」" },
];
/* 可选：E 类条目（英文对照表里带「示意」的条目）所在页面/模块，键 = proto-en.js 的中文原文，值 = 页面或模块名；没填的条目「位置」仍显示「英文对照表」 */
window.COPY_EN_PAGES = {
  /* v1.1 前台原型「引导谷歌下载弹窗」里出现的示意条目 */
  "选一颗金蛋": "引导谷歌下载弹窗 · B 砸金蛋标题（沿用现网砸金蛋，英文待核对现网）",
  "获得 ₱{n}（示意）": "引导谷歌下载弹窗 · B 砸金蛋结果（金额按实际砸出，英文待核对现网）"
};