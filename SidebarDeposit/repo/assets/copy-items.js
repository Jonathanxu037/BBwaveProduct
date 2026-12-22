/* 待确认文案清单（所有需求通用，需求包框架规范第 6.4 节「文案确认」）。
   「文案确认」页自动列出两类文案给运营确认：
     ① 本文件里写的条目：PRD「文案确认清单」、短信 / push / 弹窗 / 后台提示等还没定稿或缺失的文案；
     ② assets/proto-en.js 英文对照表里英文带「（示意）」的条目（自动读取，不用在这里重复写）。
   写法：一行一条；id 用 T01、T02…（不改号，删了也不复用）；page 页面名称，place 页面里的位置，zh 中文，en 英文（没有写 ""），
         note 为什么待确认（缺失 / 示意 / 有歧义…）。文案定稿后，把定稿内容写回 PRD 和 proto-en.js，再从这里删掉这条。
   本需求：以下是本需求新增的前台提示。中文以 PRD 12.1 为准（T07、T13、T17、T23、T24、T28 中文也待确认，其余已确认）；英文都由产品拟定，请运营确认用词。
         后台提示只用中文，不列英文；缺号是已删除的条目，编号不复用。place 里的 N×、12.1 指 PRD 的规则编号和章节。 */
window.COPY_ITEMS = [
  { id: "T01", page: "游戏页快捷侧边栏", place: "从侧边栏离开当前游戏、正在结算时的蒙层（N13）", zh: "正在结算游戏余额…", en: "Settling game balance…", note: "新增提示，英文待确认" },
  { id: "T02", page: "游戏页快捷侧边栏", place: "离开时当前局已投注、未结算，等待本局结算的蒙层（N11）", zh: "本局结算中…", en: "Settling the current round…", note: "新增提示，英文待确认" },
  { id: "T03", page: "游戏页快捷侧边栏", place: "离开前结算或余额同步失败，玩家留在当前游戏（N13）", zh: "余额同步失败，请稍后重试", en: "Balance sync failed. Please try again later.", note: "新增提示，英文待确认" },
  { id: "T06", page: "游戏页快捷侧边栏", place: "切换推荐游戏时新游戏启动失败、超时或不可进入，回到原游戏（N10）", zh: "所选游戏暂时不可用，请换一款试试", en: "This game is temporarily unavailable. Please try another.", note: "新增提示，英文待确认" },
  { id: "T07", page: "游戏页快捷侧边栏", place: "免费次数使用中，点推荐游戏、Home、Mini Banner（选择活动）、Verify Now 或准入拦截提示的引导按钮（N13）", zh: "免费次数使用中，请用完后再试", en: "Free Spins in use. Please try again after using them.", note: "新增提示，中文和英文都待确认" },
  { id: "T08", page: "游戏页快捷侧边栏", place: "推荐区没有可显示的游戏（N9）", zh: "暂无可用游戏", en: "No games available", note: "新增提示，英文待确认" },
  { id: "T09", page: "游戏页快捷侧边栏", place: "推荐区首批加载失败 / 加载更多失败（4.1）", zh: "游戏加载失败 / 加载失败，点击重试", en: "Failed to load games / Failed to load. Tap to retry.", note: "新增提示，英文待确认" },
  { id: "T10", page: "游戏页快捷侧边栏", place: "推荐区全部加载完（4.1）", zh: "没有更多了", en: "No more games", note: "新增提示，英文待确认" },
  { id: "T11", page: "游戏内充值弹窗", place: "没有任何可用的充值优惠时，替换优惠活动区的标题语（N15）", zh: "继续游戏，精彩不停！", en: "Keep the game going!", note: "新增文案，英文待确认" },
  { id: "T12", page: "游戏内充值弹窗", place: "H5 支付页被浏览器拦截、没能打开（N16）", zh: "支付页面打开失败，请重试", en: "Failed to open the payment page. Please try again.", note: "新增提示，英文待确认" },
  { id: "T13", page: "游戏内充值弹窗", place: "「支付完成」中间页不能自动关闭时；TG / Facebook 内置浏览器、小程序、PWA 中只显示前一句（5.1）", zh: "请返回游戏页面，到账后余额会自动更新 / 关闭页面", en: "Please return to the game. Your balance will update automatically once the deposit is credited. / Close this page", note: "新增提示，中文和英文都待确认；中间页不知道订单结果，所以不写「支付已完成」" },
  { id: "T14", page: "游戏内充值弹窗", place: "弹窗副标题", zh: "选择支付方式，立即充值", en: "Choose your payment method and deposit now", note: "中文已确认，英文待确认" },
  { id: "T15", page: "游戏页快捷侧边栏", place: "客服未配置或客服对话窗加载失败（N18）", zh: "客服暂时无法连接，请稍后再试 / 重试", en: "Live Chat is unavailable right now. Please try again later. / Retry", note: "新增提示，中文已确认，英文待确认" },
  { id: "T16", page: "游戏页快捷侧边栏", place: "回到原游戏失败，或到账后自动刷新游戏页面失败，跳转平台首页时（N10、N16）", zh: "游戏暂时不可用，余额已保留在账户中", en: "The game is temporarily unavailable. Your balance is safe in your account.", note: "新增提示，英文待确认" },
  { id: "T17", page: "游戏页快捷侧边栏", place: "当前局需要玩家操作才能结束时从侧边栏离开（N11）", zh: "请先完成本局再试", en: "Please finish the current round first.", note: "新增提示，中文和英文都待确认" },
  { id: "T18", page: "游戏页快捷侧边栏", place: "等待本局结算超时（N11）", zh: "本局尚未结束，请完成后再试", en: "The current round isn't over yet. Please try again after it ends.", note: "新增提示，英文待确认" },
  { id: "T19", page: "游戏页快捷侧边栏", place: "点 Mini Banner（选择活动）时活动已结束（N12）", zh: "活动已结束", en: "This promotion has ended.", note: "新增提示，英文待确认" },
  { id: "T23", page: "游戏内充值弹窗", place: "「支付完成」中间页自动关闭前（N16）", zh: "正在返回游戏…", en: "Returning to the game…", note: "新增提示，中文和英文都待确认（PRD 12.1）" },
  { id: "T24", page: "游戏页快捷侧边栏", place: "点 Mini Banner（自定义跳转链接），链接打开后（N12）", zh: "已打开跳转链接", en: "Link opened", note: "新增提示，中文和英文都待确认（PRD 12.1）" },
  { id: "T25", page: "游戏页快捷侧边栏", place: "推荐区加载中 / 底部加载更多（4.1）", zh: "加载中… / 加载更多", en: "Loading… / Load more", note: "新增文案，英文待确认" },
  { id: "T26", page: "游戏页快捷侧边栏", place: "客服对话窗标题（N18）", zh: "在线客服", en: "Live Chat", note: "新增文案，英文待确认" },
  { id: "T27", page: "游戏内充值弹窗", place: "充值弹窗标题（N14）", zh: "充值", en: "Deposit", note: "新增文案，英文待确认" },
  { id: "T28", page: "游戏页快捷侧边栏", place: "点推荐游戏、Home 或 Mini Banner（选择活动）时，准入、活动状态或免费次数校验失败或超时（N10）", zh: "网络异常，请稍后重试", en: "Network error. Please try again later.", note: "新增提示，中文和英文都待确认（PRD 12.1）" }
];
