/* 待确认文案清单（所有需求通用，需求包框架规范第 6.4 节「文案确认」）。
   「文案确认」页自动列出两类文案给运营确认：
     ① 本文件里写的条目：PRD「未定文案清单」、短信 / push / 弹窗 / 后台提示等还没定稿或缺失的文案；
     ② assets/proto-en.js 英文对照表里英文带「（示意）」的条目（自动读取，不用在这里重复写）。
   写法：一行一条；id 用 T01、T02…（不改号，删了也不复用）；page 页面名称，place 页面里的位置，zh 中文，en 英文（没有写 ""），
         note 为什么待确认。可选：lang、use。文案定稿后，把定稿内容写回 PRD 和 proto-en.js，再从这里删掉这条。 */
window.COPY_ITEMS = [
  { id: "T01", lang: "前台英文", use: "弹窗", page: "充值提交拦截", place: "KYC 弹窗（点击充值节点）标题和正文", zh: "请先完成 KYC / KYC 审核通过后即可充值。", en: "Complete KYC to Deposit / You can deposit once your KYC is approved.（示意）", note: "以现网为准：沿用现网点击充值节点的 KYC 弹窗，现网原文资料未覆盖；按钮 Verify Now、Resubmit 已与现网一致" },
  { id: "T02", lang: "前台英文", use: "弹窗", page: "充值提交拦截", place: "「KYC 审核中」提示标题和正文", zh: "KYC 审核中 / 审核通过后才能充值。", en: "KYC Under Review / You can deposit once your KYC is approved.（示意）", note: "待运营确认：沿用现有提示样式；现网只在点游戏或提现时弹「KYC 审核中」，充值环节没有这段文字，请按示意文案确认（前台 KYC 状态现网叫 Under Review）" },
  { id: "T04", lang: "前台英文", use: "弹窗", page: "聊天室红包领取拦截", place: "领取红包的 KYC 弹窗标题和正文", zh: "完成 KYC 后才能领取红包 / KYC 审核通过后即可领取红包。", en: "Complete KYC to Claim / You can claim the Angpao once your KYC is approved.（示意）", note: "本需求新增文案，待运营确认；弹窗样式和按钮（Verify Now、Resubmit）沿用现网" },
  { id: "T05", lang: "前台英文", use: "弹窗", page: "聊天室红包领取拦截", place: "领取红包时「KYC 审核中」提示正文", zh: "审核通过后才能领取红包。", en: "You can claim the Angpao once your KYC is approved.（示意）", note: "本需求新增文案，待运营确认；标题与充值环节的「KYC 审核中」相同" },
];
/* 可选：E 类条目所在页面/模块，键 = proto-en.js 的中文原文，值 = 页面或模块名 */
window.COPY_EN_PAGES = {
  "请先完成 KYC": "充值提交拦截 · KYC 弹窗",
  "KYC 审核通过后即可充值。": "充值提交拦截 · KYC 弹窗",
  "KYC 审核中": "充值提交拦截 · KYC 审核中",
  "审核通过后才能充值。": "充值提交拦截 · KYC 审核中",
  "完成 KYC 后才能领取红包": "聊天室红包领取拦截 · KYC 弹窗",
  "KYC 审核通过后即可领取红包。": "聊天室红包领取拦截 · KYC 弹窗",
  "审核通过后才能领取红包。": "聊天室红包领取拦截 · KYC 审核中",
};
