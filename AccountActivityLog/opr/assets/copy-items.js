/* 待确认文案清单（所有需求通用，需求包框架规范第 6.4 节「文案确认」）。
   「文案确认」页自动列出两类文案给运营确认：
     ① 本文件里写的条目：PRD「未定文案清单」、短信 / push / 弹窗 / 后台提示等还没定稿或缺失的文案；
     ② assets/proto-en.js 英文对照表里英文带「（示意）」的条目（自动读取，不用在这里重复写）。
   写法：一行一条；id 用 T01、T02…（不改号，删了也不复用）；page 页面名称，place 页面里的位置，zh 中文，en 英文（没有写 ""），
         note 为什么待确认（缺失 / 示意 / 有歧义…）。可选：lang 语言（如「前台英文」「后台中文」），use 用途（如「短信」「弹窗」）。
   E 类条目（上面 ② 英文对照表里的条目）的「位置」列默认只显示「英文对照表」。想让它显示成「英文对照表 · <所在页面/模块>」，在本文件末尾的 window.COPY_EN_PAGES 里加一行（可选，没填仍显示「英文对照表」）：键是 proto-en.js 里的中文原文（完全一致），值是该文字用在哪个页面或模块，如 "领取成功弹窗"。
   多迭代需求包：每条加 iter 写所属迭代（"v1.0"、"v1.1"…，完整需求写 "完整需求" 或 "full"），各迭代的文案确认页只显示本迭代的条目；编号每个迭代从 T01 起，没写 iter 的条目所有迭代都显示。文案定稿后，把定稿内容写回 PRD 和 proto-en.js，再从这里删掉这条。 */
window.COPY_ITEMS = [
  // { id: "T01", page: "【页面名称】", place: "【位置，如：领取成功弹窗标题】", zh: "【中文文案】", en: "【English copy（示意）】", note: "【英文未定稿】" },
  // 多迭代示例：{ id: "T01", iter: "v1.0", lang: "前台英文", use: "弹窗", page: "【页面名称】", place: "【位置】", zh: "【中文】", en: "【English（示意）】", note: "【英文未定稿】" },
  /* 后台切换 English 时两份日志显示的英文（规则 N16 随后台语言显示）。英文全部是草稿（示意），请运营按后台 English 界面现有叫法确认。
     「?」提示和页面提示文字（PRD 4.6）还在定稿，定稿后再补；{n}、{module} 等花括号是变量，按实际值替换。 */
  /* ---- 筛选区：后台操作日志页面 ---- */
  { id: "T01", lang: "后台英文", use: "筛选", page: "后台操作日志页面", place: "筛选名称 D01", zh: "操作人", en: "Operator（示意）", note: "英文未定稿" },
  { id: "T02", lang: "后台英文", use: "筛选", page: "两页共用", place: "筛选名称 D02、D31", zh: "操作类型", en: "Module（示意）", note: "英文未定稿；选项是所在模块，英文用 Module 更直接，和中文字面不同，请确认" },
  { id: "T03", lang: "后台英文", use: "筛选", page: "两页共用", place: "筛选名称 D03、D32", zh: "操作项", en: "Action（示意）", note: "英文未定稿" },
  { id: "T04", lang: "后台英文", use: "筛选", page: "两页共用", place: "筛选名称 D04（操作结果）、D33（结果）；表头「结果」", zh: "操作结果 / 结果", en: "Result（示意）", note: "英文未定稿；两个中文叫法英文统一为 Result" },
  { id: "T05", lang: "后台英文", use: "筛选", page: "两页共用", place: "D04、D33 下拉选项", zh: "全部 / 成功 / 失败", en: "All / Success / Failed（示意）", note: "英文未定稿" },
  { id: "T06", lang: "后台英文", use: "筛选", page: "两页共用", place: "筛选名称 D05、D38", zh: "日期范围", en: "Date Range（示意）", note: "英文未定稿" },
  { id: "T07", lang: "后台英文", use: "筛选", page: "两页共用", place: "筛选名称 D06、D39", zh: "内容搜索", en: "Keyword（示意）", note: "英文未定稿" },
  { id: "T08", lang: "后台英文", use: "按钮", page: "两页共用", place: "按钮 D07、D41", zh: "搜索", en: "Search（示意）", note: "英文未定稿；如后台现有按钮已是英文，以现有为准" },
  { id: "T09", lang: "后台英文", use: "筛选", page: "后台操作日志页面", place: "D02 下拉分组名", zh: "所在模块 / 历史类型（上线前记录）", en: "Modules / Legacy Types (before launch)（示意）", note: "英文未定稿" },
  { id: "T10", lang: "后台英文", use: "输入提示", page: "后台操作日志页面", place: "D01、D06 输入框占位文字", zh: "操作人账号；会员号 / 账号 / 手机号 / 订单号", en: "Operator account; Member ID / Account / Mobile No. / Order No.（示意）", note: "英文未定稿" },
  { id: "T11", lang: "后台英文", use: "输入提示", page: "两页共用", place: "D03、D32 操作项下拉", zh: "请先选操作类型；搜索操作项；无匹配操作项", en: "Select a module first; Search actions; No matching actions（示意）", note: "英文未定稿" },
  /* ---- 筛选区：后台会员操作日志页面 ---- */
  { id: "T12", lang: "后台英文", use: "筛选", page: "后台会员操作日志页面", place: "筛选名称 D30", zh: "会员", en: "Member（示意）", note: "英文未定稿" },
  { id: "T13", lang: "后台英文", use: "筛选", page: "后台会员操作日志页面", place: "筛选名称 D34；两页表头「操作IP」", zh: "操作IP", en: "IP Address（示意）", note: "英文未定稿" },
  { id: "T14", lang: "后台英文", use: "筛选", page: "后台会员操作日志页面", place: "筛选名称 D35 和选项", zh: "操作端：全部 / H5 / PC / PWA / iOS / Android / 后台", en: "Platform: All / H5 / PC / PWA / iOS / Android / Back Office（示意）", note: "英文未定稿" },
  { id: "T15", lang: "后台英文", use: "筛选", page: "后台会员操作日志页面", place: "筛选名称 D36 和选项", zh: "操作来源：全部 / 前台 / 后台", en: "Source: All / Player / Back Office（示意）", note: "英文未定稿；「前台」译为 Player（会员自己操作），请确认" },
  { id: "T16", lang: "后台英文", use: "筛选", page: "后台会员操作日志页面", place: "筛选名称 D37 和选项", zh: "是否异常：全部 / 仅异常", en: "Abnormal: All / Abnormal Only（示意）", note: "英文未定稿" },
  { id: "T17", lang: "后台英文", use: "按钮", page: "后台会员操作日志页面", place: "按钮 D42", zh: "导出", en: "Export（示意）", note: "英文未定稿；如后台现有导出按钮已是英文，以现有为准" },
  { id: "T18", lang: "后台英文", use: "输入提示", page: "后台会员操作日志页面", place: "D30、D34、D39 输入框占位文字", zh: "会员号 / 账号 / 手机号；完整 IP；订单号 / 关键词", en: "Member ID / Account / Mobile No.; Full IP; Order No. / Keyword（示意）", note: "英文未定稿" },
  { id: "T19", lang: "后台英文", use: "翻页", page: "后台会员操作日志页面", place: "翻页 D49", zh: "上一页 / 下一页；每页 {n} 条", en: "Previous / Next; {n} per page（示意）", note: "英文未定稿" },
  /* ---- 列名 ---- */
  { id: "T20", lang: "后台英文", use: "列名", page: "后台操作日志页面", place: "表头", zh: "操作人ID / 操作人名称", en: "Operator ID / Operator Name（示意）", note: "英文未定稿；现有列，如后台已有英文以现有为准" },
  { id: "T21", lang: "后台英文", use: "列名", page: "两页共用", place: "表头 D19、D55", zh: "操作日期（GMT+8）", en: "Date & Time (GMT+8)（示意）", note: "英文未定稿" },
  { id: "T22", lang: "后台英文", use: "列名", page: "后台操作日志页面", place: "表头 D11", zh: "事件", en: "Event（示意）", note: "英文未定稿；现有列，新记录显示操作项" },
  { id: "T23", lang: "后台英文", use: "列名", page: "两页共用", place: "表头 D09、D45", zh: "具体操作", en: "Activity（示意）", note: "英文未定稿；不用 Details，避免和「详情」重名" },
  { id: "T24", lang: "后台英文", use: "列名", page: "两页共用", place: "表头和链接 D12、D47；详情弹窗标题和按钮", zh: "详情；确认", en: "Details; OK（示意）", note: "英文未定稿" },
  { id: "T25", lang: "后台英文", use: "列名", page: "后台会员操作日志页面", place: "表头 D44", zh: "操作人名称", en: "Member（示意）", note: "英文未定稿；本列显示的是会员，英文建议直接写 Member，和中文字面不同，请确认" },
  /* ---- 详情弹窗字段 ---- */
  { id: "T26", lang: "后台英文", use: "详情", page: "两页共用", place: "详情弹窗 D13、D50 字段名", zh: "时间 / 操作人 / 会员 / 所在模块 / 操作项 / 失败原因 / 操作内容", en: "Time / Operator / Member / Module / Action / Failure Reason / Content（示意）", note: "英文未定稿" },
  { id: "T27", lang: "后台英文", use: "详情", page: "两页共用", place: "详情弹窗 D13、D50 字段名", zh: "操作端 / 设备标识 / 访问域名 / 操作IP和归属地 / 访问域名和渠道", en: "Platform / Device ID / Domain / IP & Location / Domain & Channel（示意）", note: "英文未定稿" },
  { id: "T28", lang: "后台英文", use: "详情", page: "后台会员操作日志页面", place: "详情弹窗 D50、D51 字段名", zh: "关联单号 / 操作来源 / 异常标记：是 / 否", en: "Related Order No. / Source / Abnormal: Yes / No（示意）", note: "英文未定稿" },
  { id: "T29", lang: "后台英文", use: "详情", page: "后台操作日志页面", place: "详情弹窗 D14 批量明细", zh: "批量明细：申请单号 / 会员 / 金额 / 结果 / 失败原因", en: "Batch Details: Request No. / Member / Amount / Result / Failure Reason（示意）", note: "英文未定稿" },
  { id: "T30", lang: "后台英文", use: "详情", page: "两页共用", place: "修改类操作内容", zh: "调整前 → 调整后", en: "Before → After（示意）", note: "英文未定稿" },
  /* ---- 顶部提醒和页面状态（4.6 以外的） ---- */
  { id: "T31", lang: "后台英文", use: "提醒", page: "两页共用", place: "顶部提醒栏 D40", zh: "异常行为", en: "Abnormal Activity（示意）", note: "英文未定稿" },
  { id: "T32", lang: "后台英文", use: "页面状态", page: "两页共用", place: "列表加载中、空列表", zh: "加载中…；暂无数据", en: "Loading…; No data（示意）", note: "英文未定稿；如后台现有空状态已是英文，以现有为准" },
  /* ---- 固定文字（记录内容里系统写入的文字） ---- */
  { id: "T33", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "谷歌验证失败记录（N6）", zh: "{module}，身份验证失败 {n} 次", en: "{module}, verification failed {n} time(s)（示意）", note: "英文未定稿" },
  { id: "T34", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "会员列 D44（N5）", zh: "未注册", en: "Unregistered（示意）", note: "英文未定稿" },
  { id: "T35", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "操作人名称后缀（4.2.1）", zh: "（已删除）", en: "(Deleted)（示意）", note: "英文未定稿" },
  { id: "T36", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "异常标签 D48", zh: "异常", en: "Abnormal（示意）", note: "英文未定稿" },
  { id: "T37", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "异常规则名称（4.4.4，悬停显示）", zh: "登录失败频繁 / 同一 IP 多账号注册 / 同一设备多账号登录 / 找回密码校验失败频繁 / 提款账户频繁变更", en: "Frequent login failures / Multiple sign-ups from one IP / Multiple accounts on one device / Frequent password-reset code failures / Frequent withdrawal account changes（示意）", note: "英文未定稿" },
  { id: "T38", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "后台登录失败详情（N8）", zh: "账号不存在", en: "Account not found（示意）", note: "英文未定稿；只在日志里显示，登录页仍只提示账号或密码错误" },
  { id: "T39", lang: "后台英文", use: "固定文字", page: "两页共用", place: "具体操作、详情里的处理结果", zh: "已提交，待审批 / 已提交，待审核 / 已申请，待审核", en: "Submitted, pending approval / Submitted, pending review / Applied, pending review（示意）", note: "英文未定稿" },
  { id: "T40", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "出款结果（A05-01）", zh: "已出款 / 已提交代付", en: "Paid out / Sent to payout channel（示意）", note: "英文未定稿" },
  { id: "T41", lang: "后台英文", use: "固定文字", page: "两页共用", place: "密码、密保类只记结果（N5）", zh: "已设置 / 已修改 / 已重置", en: "Set / Changed / Reset（示意）", note: "英文未定稿" },
  { id: "T42", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "批量操作汇总（N17）", zh: "{n} 笔，成功 {a} 笔，失败 {b} 笔", en: "{n} items, {a} succeeded, {b} failed（示意）", note: "英文未定稿" },
  { id: "T43", lang: "后台英文", use: "固定文字", page: "两页共用", place: "登录类失败原因后缀（N8、N18）", zh: "连续失败 {n} 次", en: "{n} failed attempts in a row（示意）", note: "英文未定稿" },
  { id: "T44", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "被拒记录（4.2.2、A11-02）", zh: "验证码已使用，未执行 / 未绑定谷歌验证器，未执行 / 不计入失败次数", en: "Code already used, not executed / Google Authenticator not linked, not executed / Not counted as a failed attempt（示意）", note: "英文未定稿" },
  { id: "T45", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "加固需求上线后的被拒记录（N7）", zh: "锁定中，被拒绝 / IP 暂停中，被拒绝 / 账号已冻结，被拒绝", en: "Rejected: account locked / Rejected: IP suspended / Rejected: account frozen（示意）", note: "英文未定稿；加固需求上线后才出现" },
  { id: "T46", lang: "后台英文", use: "固定文字", page: "后台操作日志页面", place: "谷歌验证器、冻结结果（A10-01、A11-04）", zh: "已解绑，对方已下线 / 已冻结，已强制下线", en: "Unlinked, user logged out / Frozen, user forced to log out（示意）", note: "英文未定稿；后一条加固需求上线后才出现" },
  { id: "T47", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "会员操作结果（B01、B02、B03、B07、B08）", zh: "已退出 / 校验通过 / 冻结，只能查看 / KYC 已自动完成 / 已发放认证奖励 / 账号已停用", en: "Logged out / Verified / Frozen, view only / KYC auto-completed / Verification reward credited / Account deactivated（示意）", note: "英文未定稿" },
  { id: "T48", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "KYC 提交结果（B08-01）", zh: "自动审核通过 / 已转人工审核", en: "Auto-approved / Sent for manual review（示意）", note: "英文未定稿" },
  { id: "T49", lang: "后台英文", use: "固定文字", page: "后台会员操作日志页面", place: "后台代会员操作（D45、B09-01）", zh: "（后台 · {后台账号}）；自我排除未到期，提前恢复", en: "(Back Office · {account}); Restored before Self-Exclusion ended（示意）", note: "英文未定稿" },
  /* ---- 模块名 ---- */
  { id: "T50", lang: "后台英文", use: "模块名", page: "后台操作日志页面", place: "所在模块、操作项（N2、N16）", zh: "操作日志的所在模块和操作项名称：英文名称与后台英文菜单一致，由技术按菜单取", en: "", note: "说明条目，不逐条列；请运营确认这个取法，以及后台英文菜单名本身是否需要调整" },
  { id: "T51", lang: "后台英文", use: "模块名", page: "后台操作日志页面", place: "所在模块示例", zh: "财务管理 › 提款记录 / 财务管理 › 充值记录 / 用户管理 › 会员 / 充值配置", en: "Finance › Withdrawal Records / Finance › Deposit Records / User Management › Members / Deposit Settings（示意）", note: "示例；资料未覆盖后台英文菜单名，以后台 English 界面实际菜单为准" },
  { id: "T52", lang: "后台英文", use: "模块名", page: "后台操作日志页面", place: "不在菜单里的模块（N2）", zh: "后台登录 / 右上角 › 谷歌验证码 / 右上角 › 修改密码", en: "Back Office Login / Top Right › Google Authenticator / Top Right › Change Password（示意）", note: "英文未定稿；这三个不是菜单，需要单独定英文" },
  { id: "T53", lang: "后台英文", use: "模块名", page: "后台会员操作日志页面", place: "所在模块 11 个（4.4.2，不是后台菜单）", zh: "注册登录 / 找回密码 / 账号安全 / 第三方账号 / 提款账户 / 充值提现 / 自我限制 / KYC / 后台代会员操作 / 活动奖励 / 个人资料与互动", en: "Register & Login / Forgot Password / Account Security / Linked Accounts / Withdrawal Accounts / Deposit & Withdrawal / Responsible Gaming Limits / KYC / Changes by Back Office / Rewards / Profile & Feedback（示意）", note: "英文未定稿；这 11 个是本需求新定的分类，没有现成菜单可取，需要逐个确认" },
  { id: "T54", lang: "后台英文", use: "模块名", page: "后台会员操作日志页面", place: "会员操作日志操作项（4.4.2，共 52 项）", zh: "会员操作日志的操作项名称（如修改手机号、发起提现、领取奖励）", en: "Change Mobile Number / Withdrawal Request / Claim Reward（示意，其余由技术按同一写法起草）", note: "说明条目；英文和前台 App 现有叫法一致，如 Deposit、Withdrawal、Claim" },
  /* ---- 失败原因：通用（N4） ---- */
  { id: "T55", lang: "后台英文", use: "失败原因", page: "后台操作日志页面", place: "通用失败原因（N4）", zh: "无权限 / 数据状态已变化 / 提交内容不符合规则（{项目}） / 系统异常（操作未执行）", en: "No permission / Data has changed / Invalid input ({field}) / System error, not executed（示意）", note: "英文未定稿" },
  { id: "T56", lang: "后台英文", use: "失败原因", page: "后台会员操作日志页面", place: "通用失败原因（N4）", zh: "账号状态不允许（{状态}） / 登录已失效 / 操作过于频繁 / 系统异常（操作未执行）", en: "Account status not allowed ({status}) / Session expired / Too many requests / System error, not executed（示意）", note: "英文未定稿" },
  /* ---- 失败原因：高频示例 ---- */
  { id: "T57", lang: "后台英文", use: "失败原因", page: "后台操作日志页面", place: "订单、审批类", zh: "订单已被他人处理 / 订单已被他人锁定 / 申请已被他人审批 / 已被他人处理", en: "Order already processed by another user / Order locked by another user / Request already reviewed by another user / Already processed by another user（示意）", note: "英文未定稿" },
  { id: "T58", lang: "后台英文", use: "失败原因", page: "后台操作日志页面", place: "资金类", zh: "余额不足 / 金额超出单次上限 / 可用额度不足 / 代付渠道返回失败 / 活动预算不足", en: "Insufficient balance / Amount exceeds single-transaction limit / Insufficient available credit / Payout channel failed / Insufficient promo budget（示意）", note: "英文未定稿" },
  { id: "T59", lang: "后台英文", use: "失败原因", page: "两页共用", place: "验证码、密码类", zh: "验证码错误 / 验证码过期 / 账号或密码错误 / 原密码错误 / 新密码不符合规则 / 错误次数用完已锁定", en: "Incorrect code / Code expired / Incorrect account or password / Incorrect current password / New password does not meet requirements / Locked after too many attempts（示意）", note: "英文未定稿" },
  { id: "T60", lang: "后台英文", use: "失败原因", page: "后台会员操作日志页面", place: "注册、手机号类", zh: "手机号未注册 / 手机号已注册 / 手机号已被其他账号使用 / 当日发送次数超过上限", en: "Mobile number not registered / Mobile number already registered / Mobile number used by another account / Daily send limit reached（示意）", note: "英文未定稿" },
  { id: "T61", lang: "后台英文", use: "失败原因", page: "后台会员操作日志页面", place: "合规类", zh: "自我排除中（到期时间 {时间} / 永久） / 账号已停用或注销 / 未完成 KYC / 未满 21 岁 / 命中 NDRP 名单 / 超出自我限制的充值限额", en: "Self-excluded (until {time} / permanent) / Account deactivated or closed / KYC not completed / Under 21 / On NDRP list / Exceeds self-set deposit limit（示意）", note: "英文未定稿；21+ 按规范写法" },
  { id: "T62", lang: "后台英文", use: "失败原因", page: "后台会员操作日志页面", place: "充值提现类（B06）", zh: "超出可提现金额（流水未完成） / 低于最小或高于最大提款金额 / 未绑定提款账户 / 提款间隔未到 / 金额超出限额", en: "Exceeds withdrawable amount (turnover not met) / Below minimum or above maximum withdrawal / No withdrawal account / Withdrawal interval not reached / Amount exceeds limit（示意）", note: "英文未定稿" },
  { id: "T63", lang: "后台英文", use: "失败原因", page: "后台会员操作日志页面", place: "提款账户、奖励类（B05、B10）", zh: "超出可绑定数量 / 人脸核验未通过 / 已领取 / 已过期 / 不满足领取条件（{条件}）", en: "Account limit reached / Face verification failed / Already claimed / Expired / Requirement not met ({condition})（示意）", note: "英文未定稿" },
  /* ---- 「?」提示（PRD 4.6 定稿中文，逐字） ---- */
  { id: "T64", lang: "后台英文", use: "「?」提示", page: "后台操作日志页面", place: "D02 操作类型", zh: "按操作所在的菜单筛选；几个页面共用的操作只显示一级菜单。查上线前的记录请选「历史类型」。", en: "Filter by the menu where the action was done. Actions shared by several pages show the top-level menu only. For records before launch, select Legacy Types.（示意）", note: "英文未定稿" },
  { id: "T65", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D31 操作类型", zh: "按所在模块筛选；选模块后可在「操作项」里继续筛选。", en: "Filter by module. After selecting a module, you can filter further by Action.（示意）", note: "英文未定稿" },
  { id: "T66", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D03、D32 操作项", zh: "只对上线后的新记录生效；选「全部」时上线前的记录照常显示。", en: "Applies to new records only. Select All to also show records before launch.（示意）", note: "英文未定稿" },
  { id: "T67", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D05、D38 日期范围", zh: "按 GMT+8 时间查询，可选最近 180 天内任意区间；超过 30 天时按 30 天一段分段查询，翻到末尾自动接着查。", en: "Time in GMT+8. Any range within the last 180 days. Ranges over 30 days load in 30-day batches; the next batch loads when you reach the end.（示意）", note: "英文未定稿" },
  { id: "T68", lang: "后台英文", use: "「?」提示", page: "后台操作日志页面", place: "D06 内容搜索", zh: "会员号、账号、手机号、订单号可直接精确查询；其他关键词需先填写操作人，或同时输入订单号，或把日期范围缩小到 1 天以内。", en: "Member ID, account, mobile number and order number search exact matches. For other keywords, fill in Operator, add an order number, or narrow the date range to 1 day.（示意）", note: "英文未定稿" },
  { id: "T69", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D39 内容搜索", zh: "会员号、账号、手机号、订单号可直接精确查询；其他关键词需先填写会员，或同时输入订单号，或把日期范围缩小到 1 天以内。", en: "Member ID, account, mobile number and order number search exact matches. For other keywords, fill in Member, add an order number, or narrow the date range to 1 day.（示意）", note: "英文未定稿" },
  { id: "T70", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D34 操作IP", zh: "输入完整 IP 精确查询，上线前后的记录都能查。", en: "Enter the full IP for an exact match. Works for records before and after launch.（示意）", note: "英文未定稿" },
  { id: "T71", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D13、D50 详情弹窗「设备标识」", zh: "区分同一台设备的标识，以及设备型号、浏览器或 App 版本；标识相同表示同一台设备。", en: "Identifies the device, with device model and browser or App version. The same ID means the same device.（示意）", note: "英文未定稿" },
  { id: "T72", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D50 详情弹窗「访问域名和渠道」", zh: "会员访问的域名，以及所属代理或推广渠道。", en: "Domain the member used, and the member's agent or referral channel.（示意）", note: "英文未定稿" },
  { id: "T73", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D09、D45 具体操作", zh: "一句话说明这次操作：所在模块 · 操作项 · 主要内容 · 结果。上线前的记录显示「-」，请点「详情」查看。", en: "One-line summary: Module · Action · Key info · Result. Records before launch show \"-\"; click Details to view.（示意）", note: "英文未定稿" },
  { id: "T74", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D46 结果", zh: "上线前的记录结果可能不准确，以详情为准。", en: "Results of records before launch may be inaccurate. Check Details.（示意）", note: "英文未定稿" },
  { id: "T75", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D49 翻页", zh: "为提高查询速度，只提供上一页、下一页，不显示总条数。", en: "For faster search, only Previous and Next are available, without a total count.（示意）", note: "英文未定稿" },
  { id: "T76", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D04 操作结果、D33 结果", zh: "按成功或失败筛选，只对上线后的新记录生效。", en: "Filter by success or failure. Applies to new records only.（示意）", note: "英文未定稿；两处中文相同，合成一条" },
  { id: "T77", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D30 会员", zh: "输入会员号、会员账号或手机号精确查询，结果里的手机号脱敏显示。", en: "Enter a member ID, account or mobile number for an exact match. Mobile numbers are masked in results.（示意）", note: "英文未定稿" },
  { id: "T78", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D35 操作端", zh: "会员操作时所用的端；「后台」表示后台人员代会员操作。", en: "Platform the member used. Back Office means staff acted for the member.（示意）", note: "英文未定稿" },
  { id: "T79", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D36 操作来源", zh: "前台：会员自己操作；后台：后台人员代会员操作。", en: "Player: done by the member. Back Office: done by staff for the member.（示意）", note: "英文未定稿；Player 与 T15 选项一致" },
  { id: "T80", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D37 是否异常", zh: "只看命中异常规则的记录；鼠标移到「异常」标签可看规则名称。", en: "Show only records that hit an abnormal rule. Hover over the Abnormal tag to see the rule.（示意）", note: "英文未定稿" },
  { id: "T81", lang: "后台英文", use: "「?」提示", page: "后台会员操作日志页面", place: "D44 操作人名称", zh: "显示会员账号（手机号账号显示前 3 位和后 4 位）和会员号；没有对应会员时显示「未注册」。", en: "Shows member account (mobile accounts show first 3 and last 4 digits) and member ID. Shows Unregistered if no member matches.（示意）", note: "英文未定稿" },
  { id: "T82", lang: "后台英文", use: "「?」提示", page: "两页共用", place: "D40 顶部「异常行为」", zh: "今天（GMT+8）命中异常规则的会员操作记录数，点击查看。", en: "Member records that hit an abnormal rule today (GMT+8). Click to view.（示意）", note: "英文未定稿" },
  /* ---- 页面提示文字（PRD 4.6 定稿中文，逐字） ---- */
  { id: "T83", lang: "后台英文", use: "页面提示", page: "两页共用", place: "D08、D43 日期为空", zh: "请选择日期范围。", en: "Please select a date range.（示意）", note: "英文未定稿" },
  { id: "T84", lang: "后台英文", use: "页面提示", page: "两页共用", place: "D08、D43 结束日期早于开始日期", zh: "结束日期不能早于开始日期。", en: "End date cannot be earlier than start date.（示意）", note: "英文未定稿" },
  { id: "T85", lang: "后台英文", use: "页面提示", page: "后台会员操作日志页面", place: "D49 下一页后面没有数据", zh: "没有更多记录。", en: "No more records.（示意）", note: "英文未定稿" },
  { id: "T86", lang: "后台英文", use: "页面文字", page: "后台操作日志页面", place: "D16 分页条数（分段查询时）", zh: "已加载 {n} 条", en: "{n} loaded（示意）", note: "英文未定稿；N 为变量" },
  { id: "T87", lang: "后台英文", use: "页面提示", page: "后台会员操作日志页面", place: "D49 加载下一段时表格末尾", zh: "加载中…", en: "Loading…（示意）", note: "英文未定稿；与 T32 列表加载中同一英文" },
  { id: "T88", lang: "后台英文", use: "页面文字", page: "后台操作日志页面", place: "D14 批量明细分页", zh: "共 {n} 条", en: "{n} in total（示意）", note: "英文未定稿；N 为变量" },
  { id: "T89", lang: "后台英文", use: "页面提示", page: "系统参数管理", place: "异常规则阈值超出范围（N19）", zh: "阈值超出可填范围。", en: "Threshold is out of range.（示意）", note: "英文未定稿" },
  { id: "T90", lang: "后台英文", use: "页面提示", page: "后台操作日志页面", place: "D08 搜索条件不满足", zh: "请先填写操作人或单号，或把日期范围缩小到 1 天以内。", en: "Fill in Operator or an order number, or narrow the date range to 1 day.（示意）", note: "英文未定稿" },
  { id: "T91", lang: "后台英文", use: "页面提示", page: "后台会员操作日志页面", place: "D43 搜索条件不满足", zh: "请先填写会员或单号，或把日期范围缩小到 1 天以内。", en: "Fill in Member or an order number, or narrow the date range to 1 day.（示意）", note: "英文未定稿" },
  { id: "T92", lang: "后台英文", use: "页面提示", page: "后台会员操作日志页面", place: "D42 导出成功", zh: "导出成功，共 {n} 条。", en: "Exported {n} records.（示意）", note: "英文未定稿；N 为变量" },
  { id: "T93", lang: "后台英文", use: "页面提示", page: "后台会员操作日志页面", place: "D42 导出超上限", zh: "超过单次导出上限（10 万条），请缩小查询范围。", en: "Exceeds the export limit (100,000 records). Please narrow your search.（示意）", note: "英文未定稿" },
  { id: "T94", lang: "后台英文", use: "页面提示", page: "两页共用", place: "D17、D53 加载失败", zh: "加载失败；按钮「重试」", en: "Failed to load; button: Retry（示意）", note: "英文未定稿" },
  { id: "T95", lang: "后台英文", use: "页面提示", page: "两页共用", place: "D18、D54 无权限", zh: "没有查看权限，请联系管理员开通。", en: "No access. Please contact your admin.（示意）", note: "英文未定稿" }
];
/* 可选：E 类条目（英文对照表里带「示意」的条目）所在页面/模块，键 = proto-en.js 的中文原文，值 = 页面或模块名；没填的条目「位置」仍显示「英文对照表」 */
window.COPY_EN_PAGES = {
  // "【中文文案】": "【所在页面/模块】",
};