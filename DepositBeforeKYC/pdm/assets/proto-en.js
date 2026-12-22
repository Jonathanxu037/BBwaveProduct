/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。
   本表英文为初稿，带「（示意）」的英文待定稿；KYC 弹窗沿用现网，以现网原文为准。 */
window.PROTO_EN = {
  "钱包": "Wallet",
  "总余额": "Total Balance",
  "充值": "Deposit",
  "提现": "Withdraw",
  "返回": "Back",
  "关闭": "Close",
  "充值金额": "Amount",
  "支付方式": "Payment Method",
  "确定充值": "Submit",
  "请先完成 KYC": "Complete KYC to Deposit（示意）",
  "KYC 审核通过后即可充值。": "You can deposit once your KYC is approved.（示意）",
  "立即认证": "Verify Now",
  "重新提交": "Resubmit",
  "KYC 审核中": "KYC Under Review（示意）",
  "审核通过后才能充值。": "You can deposit once your KYC is approved.（示意）",
  "知道了": "OK",
  "聊天室": "Chat Room",
  "今晚手气不错！": "Lucky night!",
  "谢谢红包！": "Thanks for the Angpao!",
  "说点什么…": "Say something…",
  "幸运红包": "Lucky Angpao",
  "点击领取": "Tap to claim",
  "已领取": "Claimed",
  "已领完": "Fully claimed",
  "已过期": "Expired",
  "完成 KYC 后才能领取红包": "Complete KYC to Claim（示意）",
  "KYC 审核通过后即可领取红包。": "You can claim the Angpao once your KYC is approved.（示意）",
  "审核通过后才能领取红包。": "You can claim the Angpao once your KYC is approved.（示意）",
};
