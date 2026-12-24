/* 文档中英切换（设计说明、测试说明等给菲律宾籍 UI、测试人员看的页面用；需求包框架规范第 6.5 节「双语文档」，2026-12-11）。
   写法：同一段内容写两份，中文加 class="zh"，紧跟着的英文加 class="en"，例如
     <p class="zh">玩家点击领取后……</p><p class="en">After the player taps Claim, ...</p>
     表格单元格里：<td><span class="zh">已领取</span><span class="en">Claimed</span></td>
   页面右上角显示「双语 / 中文 / English」按钮（和客服 QA 一致），记住上次选择；第一次打开时，浏览器语言是中文就显示中文，否则显示英文。
   某段中文后面没有紧跟英文时：英文模式下仍显示这段中文（不留空白）；本地预览（本机文件或 localhost）用红框标出，并在左下角显示缺英文的条数。 */
(function () {
  var KEY = "doc-lang", html = document.documentElement;
  var css = "html.doc-zh .en{display:none!important}html.doc-en .zh:not(.zh-solo){display:none!important}html.doc-both .en{display:block;color:#555}html.doc-both span.en,html.doc-both td .en,html.doc-both th .en,html.doc-both li .en{display:inline}html.doc-both span.en::before,html.doc-both li .en::before,html.doc-both td .en::before,html.doc-both th .en::before{content:\" / \"}"
    + ".doc-lang-sw{position:fixed;top:8px;right:12px;z-index:50;display:inline-flex;border:1px solid #D6C3F0;border-radius:6px;overflow:hidden;background:#fff;font:700 12px/1 'Microsoft YaHei','微软雅黑',sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.12)}"
    + ".doc-lang-sw button{border:0;background:none;padding:6px 10px;cursor:pointer;color:#5B2A9E;font:inherit}"
    + ".doc-lang-sw button.on{background:#5B2A9E;color:#fff}"
    + ".topbar .doc-lang-sw{position:static;margin-left:auto;box-shadow:none}"
    + ".zh-solo.zh-miss{outline:2px solid #D8242F;outline-offset:2px}"
    + ".doc-lang-badge{position:fixed;left:12px;bottom:12px;z-index:50;background:#D8242F;color:#fff;padding:6px 10px;border-radius:6px;font:12px/1.4 'Microsoft YaHei','微软雅黑',sans-serif}"
    + ".doc-lang-badge.ok{background:#2E9A58}"
    /* 双语文档表格（2026-12-15，「APP推送通知权限开启引导」提出：390 宽时英文单词从中间断开，如「Stat / e」）：
       宽屏按内容自动分列宽，单词不从中间断开；600px 以下每行改成一张卡片，每格前面显示列名，不出现水平滚动 */
    + "html.doc-bi .paper table[data-fit]{table-layout:auto}"
    + "html.doc-bi .paper table[data-fit] th,html.doc-bi .paper table[data-fit] td{word-break:normal;overflow-wrap:break-word}"
    + "html.doc-bi .paper table[data-fit] .cell-lbl{display:none}"
    /* 表格里的原型截图缩略图（2026-12-15，截图列只分到约 81px 时 120px 的缩略图会超出表格）：
       放图片的单元格最小 132px，缩略图保持约 120px；万一仍不够，图片按单元格宽度缩小，不超出表格 */
    + "html.doc-bi .paper table[data-fit] td:has(img){min-width:132px}"
    + "html.doc-bi .paper table[data-fit] td img{max-width:100%!important;height:auto!important}"
    + "@media (max-width:600px){html.doc-bi .paper table[data-fit],html.doc-bi .paper table[data-fit] tbody,html.doc-bi .paper table[data-fit] tr,html.doc-bi .paper table[data-fit] td{display:block;width:auto!important}"
    + "html.doc-bi .paper table[data-fit] thead{display:none}"
    + "html.doc-bi .paper table[data-fit] tr{border:1px solid #E2E0DC;border-radius:8px;margin:0 0 10px;padding:6px 8px;background:#fff}"
    + "html.doc-bi .paper table[data-fit] td{border:0!important;padding:3px 0!important}"
    + "html.doc-bi .paper table[data-fit] .cell-lbl{display:block;font-weight:700;color:#5B2A9E;font-size:11.5px;margin-bottom:1px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var local = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var lang = (/^(both|zh|en)$/.test(get() || "") && get()) || (/^zh/i.test(navigator.language || "") ? "zh" : "en");
  function apply(v) {
    lang = v; html.classList.toggle("doc-en", v === "en"); html.classList.toggle("doc-zh", v === "zh"); html.classList.toggle("doc-both", v === "both"); html.setAttribute("lang", v === "en" ? "en" : "zh-CN");
    [].forEach.call(document.querySelectorAll(".doc-lang-sw button"), function (b) { b.classList.toggle("on", b.getAttribute("data-v") === v); });
  }
  function scan() {
    var miss = 0;
    [].forEach.call(document.querySelectorAll(".zh"), function (el) {
      var n = el.nextElementSibling, ok = n && n.classList.contains("en") && n.textContent.trim() && !/【[^】]*】/.test(n.textContent);   /* 英文里还有【】占位的也算缺 */
      el.classList.toggle("zh-solo", !ok); el.classList.toggle("zh-miss", !ok && local); if (!ok) miss++;
    });
    if (!local) return;
    var bd = document.querySelector(".doc-lang-badge");
    if (!bd) { bd = document.createElement("div"); bd.className = "doc-lang-badge"; bd.setAttribute("role", "status"); document.body.appendChild(bd); }
    bd.textContent = miss ? "英文缺 " + miss + " 段（红框标出）" : "中英内容齐全";
    bd.classList.toggle("ok", !miss);
  }
  function mount() {
    if (document.querySelector(".doc-lang-sw")) return;
    var sw = document.createElement("div"); sw.className = "doc-lang-sw"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "语言 / Language");
    [["both", "双语"], ["zh", "中文"], ["en", "English"]].forEach(function (x) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-v", x[0]); b.textContent = x[1];
      b.addEventListener("click", function () { put(x[0]); apply(x[0]); });
      sw.appendChild(b);
    });
    var bar = document.querySelector(".topbar"); (bar || document.body).appendChild(sw);
    apply(lang);
  }
  apply(lang);
  /* 窄屏卡片用的列名：把表头每格的内容（含中英两份）复制到对应单元格开头，宽屏隐藏 */
  function labels() {
    [].forEach.call(document.querySelectorAll(".paper table[data-fit]"), function (tb) {
      var ths = tb.querySelectorAll("thead th"); if (!ths.length) return;
      [].forEach.call(tb.querySelectorAll("tbody tr"), function (tr) {
        [].forEach.call(tr.children, function (td, i) { if (!ths[i] || td.querySelector(".cell-lbl")) return; var l = document.createElement("span"); l.className = "cell-lbl"; l.setAttribute("aria-hidden", "true"); l.innerHTML = ths[i].innerHTML; td.insertBefore(l, td.firstChild); });
      });
    });
  }
  html.classList.add("doc-bi");
  function start() { scan(); labels(); mount(); setTimeout(function () { var sw = document.querySelector(".doc-lang-sw"), bar = document.querySelector(".topbar"); if (sw && bar && sw.parentNode !== bar) bar.appendChild(sw); }, 300); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
