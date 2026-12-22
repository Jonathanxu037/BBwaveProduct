/* 前台原型英文对照表（所有需求通用，需求包框架规范第 1 节第 ⑤ 步、第 4 节「原型语言」）。
   制作需求时，前台原型的手机画面和其他所有内容一样用中文；打包前，把手机画面里的每一条中文和对应英文写进本表。
   发布站点（打包生成的四个角色站点）的前台原型画面按本表显示英文；规则批注、模拟场景、模拟操作、演示反馈不翻译。
   本地预览英文效果：原型页地址加 ?lang=en（漏翻的中文会用红框标出，左下角显示漏翻条数），加 ?lang=zh 切回中文。
   写法：一行一条；键是画面里的中文原文（去掉首尾空格后完全一致），值是英文（和线上用词一致）。
         带变量的写成 "剩余 {n} 次": "{n} spins left"，{} 里的名字两边一致。
   PRD 附录 C「前台文案中英对照」自动读取本表显示，不用另写。 */
window.PROTO_EN = {
  "请仔细阅读我们的": "Please read our",
  "负责任博彩": "Responsible Gaming",
  "指引。": "guidelines carefully.",
  "我已年满 21 岁。": "I am over 21 years of age.",
  /* 第 2 条：上为老站原文，下为新站原文 */
  "我不是政府官员或与政府及其机构运作直接相关的雇员，也不是菲律宾武装部队（含陆军、海军、空军）或菲律宾国家警察的成员。": "I am not a government official or employee connected directly with the operation of the government or any of its agencies, a member of the Armed Forces of the Philippines, including the Army, Navy, Air Force, or the Philippine National Police.",
  "我不是政府官员，或与政府及其机构运作直接相关的雇员、菲律宾武装部队（含陆军、海军、空军）或菲律宾国家警察的成员。": "I am not a government official, or employee connected directly with the operation of the Government or any of its agencies, member of the Armed Forces of the Philippines, including the Army, Navy, Air Force, or the Philippine National Police.",
  "我不是博彩从业许可（GEL）持有人。": "I am not a Gaming Employment License (GEL) holder.",
  "我不在 PAGCOR 国家限制人员数据库（NDRP）中。": "I am not included in PAGCOR's National Database of Restricted Persons (NDRP).",
  "我已阅读并同意 789 的": "I have read and agree to 789's",
  "使用条款与条件": "Terms of Use & Conditions",
  "。": ".",
  "我已阅读并同意 789Games 的": "I have read and agree to 789Games's",
  "条款与条件": "Terms and Conditions",
  "严禁在公共场所游戏。": "Playing in public places is strictly prohibited.",
  "严禁在公共场所游戏": "Playing in public places is strictly prohibited",
  "经查不符合游戏资格的玩家，其账户内的资金或额度将被没收并归政府所有。": "Funds or credits in the account of player who is found ineligible to play shall mean forfeiture of said funds/credits in favor of the Government.",
  "问题赌博支持与帮助": "Support and Help for Problem Gambling",
  "退出": "Exit",
  "我同意": "I Agree",
  "‹ 返回": "‹ Back"
};