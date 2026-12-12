/* 「访问受限」弹窗：本需求前台原型共用组件（KYC结束页、访问受限弹窗页调用这一份；已废弃的注册页、登录页也仍引用，避免各页文案不一致）。
   内容按设计稿「访问受限弹窗设计稿-789Games-2026-12-04.png」还原，英文文案原样保留；站点标志和下方机构标志用文字示意，以设计稿图片为准。
   用法：NDRP_POPUP.show({ site: "games" | "bingo", marks: true/false, onAction: function (act) {} })；act = ok / x / cs / tel / mail / web（Customer Service 和 Live Chat 都是 cs，打开同一个在线客服；web 为求助机构网址）。
   可点项只有：客服电话、客服邮箱、Customer Service、Live Chat、求助机构网址（PRD N28）；求助机构电话和邮箱、NPGH 热线、两个 PAGCOR 邮箱为纯文字。
   设计稿里 Live Chat 是普通文字，第 2 轮按 N28 改为可点（和 Customer Service 同一入口），颜色沿用 Customer Service，以设计确认为准。
   类名统一带 nd- 前缀，不和模板通用样式重名。 */
(function () {
  var CSS = [
    ".nd-ov{position:absolute;inset:30px 0 0;background:rgba(0,0,0,.62);z-index:6;display:flex;flex-direction:column;justify-content:flex-end}",
    ".nd-bg{position:absolute;inset:0 0 auto;height:120px;padding:10px 14px;display:flex;align-items:center;gap:8px;opacity:.55}",
    ".nd-bg span{border-radius:8px;padding:6px 12px;font-size:12px;font-weight:700;background:#2f5d3f;color:#fff}",
    ".nd-sheet{position:relative;background:#fff;color:#222;border-radius:18px 18px 0 0;max-height:calc(100% - 64px);overflow-y:auto;padding:20px 18px 14px;text-align:center;font-family:Arial,\"Microsoft YaHei\",sans-serif;scrollbar-width:none;display:grid;gap:8px}",
    ".nd-sheet::-webkit-scrollbar{display:none}",
    ".nd-x{all:unset;cursor:pointer;position:absolute;top:10px;right:12px;width:30px;height:30px;display:grid;place-items:center;font-size:26px;color:#555;line-height:1;z-index:2}",
    ".nd-x:focus-visible,.nd-ok:focus-visible{outline:2px solid #0E8F58;outline-offset:2px}",
    ".nd-blk{position:relative}",
    ".nd-mk{position:absolute;left:-12px;top:0;width:16px;height:16px;border-radius:50%;background:#6A2BB8;color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center;font-family:Arial,sans-serif}",
    ".nd-logo{display:inline-grid;justify-items:center;line-height:1;margin:0 auto}",
    ".nd-logo .n{display:flex;gap:1px}",
    ".nd-logo .n i{font-style:normal;width:22px;height:24px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:900;font-size:16px}",
    ".nd-logo .n i:nth-child(1){background:#3BB54A}.nd-logo .n i:nth-child(2){background:#F15A24}.nd-logo .n i:nth-child(3){background:#8E44AD}",
    ".nd-logo .w{font-weight:900;font-size:17px;letter-spacing:.02em;color:#1d1d1f;margin-top:2px}",
    ".nd-logo.sm .n i{width:15px;height:16px;font-size:11px}.nd-logo.sm .w{font-size:11px}",
    ".nd-shield{display:block;margin:2px auto 0}",
    ".nd-t{margin:0;font-size:22px;font-weight:800;color:#111}",
    ".nd-b{margin:0;font-size:14.5px;font-weight:700;color:#111;line-height:1.4}",
    ".nd-p{margin:0;font-size:12.5px;color:#555;line-height:1.5}",
    ".nd-p b{color:#222}",
    ".nd-cs{color:#0E9F6E;font-weight:700;text-decoration:none}",
    ".nd-ct{display:flex;justify-content:center;align-items:center;gap:8px;font-size:17px;color:#333;text-decoration:none}",
    ".nd-ct i{font-style:normal;width:22px;height:22px;border-radius:50%;background:#0E9F6E;color:#fff;display:grid;place-items:center;font-size:12px}",
    ".nd-ph{font-size:13px;color:#C00000;border:1px dashed #C00000;border-radius:4px;padding:1px 4px;overflow-wrap:anywhere}",
    ".nd-ok{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;height:44px;line-height:44px;border-radius:10px;background:linear-gradient(180deg,#8EE08A,#3E9F44);color:#fff;font-weight:800;font-size:16px;text-align:center;box-shadow:0 2px 0 #2e7d33}",
    ".nd-help{border-top:1px solid #eee;padding-top:8px;display:grid;gap:3px}",
    ".nd-help b{font-size:12.5px;color:#222}",
    ".nd-help p{margin:0;font-size:10.5px;color:#666;line-height:1.45}",
    ".nd-help u{color:#0E9F6E}",
    ".nd-logos{display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:6px}",
    ".nd-bd{display:grid;place-items:center;border-radius:50%;font-weight:900;font-family:Arial,sans-serif}",
    ".nd-bd.pg{width:30px;height:30px;background:#1E3C8C;color:#fff;font-size:7px}",
    ".nd-bd.a21{width:30px;height:30px;border:3px solid #D7263D;color:#D7263D;font-size:13px}",
    ".nd-txt21{font-size:7px;font-weight:800;color:#D7263D;text-align:left;line-height:1.2;border:1px solid #D7263D;padding:1px 3px}",
    ".nd-npgh{font-size:8px;color:#D7263D;font-weight:800;text-align:left;line-height:1.15}",
    ".nd-npgh b{display:block;font-size:13px}",
    ".nd-need{font-size:9px;color:#1E3C8C;font-weight:700;text-align:left;line-height:1.3}",
    ".nd-fine{margin:0;font-size:9px;color:#444;font-weight:700}",
    ".nd-foot{display:flex;align-items:center;gap:8px;text-align:left}",
    ".nd-foot div{display:grid;font-size:8.5px;color:#555;flex:1}",
    ".nd-foot div b{color:#1E3C8C;font-size:9px}"
  ].join("");

  function logo(site, small) {
    return '<div class="nd-logo' + (small ? " sm" : "") + '"><div class="n"><i>7</i><i>8</i><i>9</i></div><div class="w">' + (site === "bingo" ? "BINGO" : "GAMES") + "</div></div>";
  }
  var SHIELD = '<svg class="nd-shield" viewBox="0 0 80 90" width="70" height="80" aria-hidden="true"><defs><linearGradient id="ndg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8FF5C4"/><stop offset="1" stop-color="#11A869"/></linearGradient></defs>' +
    '<path d="M40 4 L72 16 V42 C72 64 58 78 40 86 C22 78 8 64 8 42 V16 Z" fill="url(#ndg)" stroke="#0E8F58" stroke-width="2"/>' +
    '<path d="M32 41 V34 a8 8 0 0 1 16 0 V41" fill="none" stroke="#E9FFF4" stroke-width="4"/><rect x="27" y="40" width="26" height="20" rx="4" fill="#E9FFF4"/>' +
    '<circle cx="40" cy="48" r="3" fill="#11A869"/><rect x="39" y="49" width="2" height="6" fill="#11A869"/></svg>';

  function mk(on, n) { return on ? '<span class="nd-mk" aria-hidden="true">' + n + "</span>" : ""; }

  function html(o) {
    var m = !!o.marks;
    /* 789Bingo 版客服电话、邮箱以老站设计稿为准（Q2），老站稿出来前用占位文字，避免把 789Games 的号码当成老站号码（PRD N27） */
    var bingo = o.site === "bingo";
    var TEL = bingo ? '<span class="nd-ph">789Bingo 客服电话（待老站设计稿）</span>' : "+63 2 5310 5450";
    var MAIL = bingo ? '<span class="nd-ph">789Bingo 客服邮箱（待老站设计稿）</span>' : "support@bbwave.ph";
    return '<div class="nd-bg" aria-hidden="true"><span>Login</span><span>Register</span></div>' +
      '<div class="nd-sheet" role="dialog" aria-modal="true" aria-label="Access Restricted">' +
      '<button type="button" class="nd-x" data-act="x" aria-label="Close" data-dev="D06">×</button>' +
      '<div class="nd-blk">' + mk(m, "①") + logo(o.site) + SHIELD + "</div>" +
      '<div class="nd-blk">' + mk(m, "②") + '<h3 class="nd-t">Access Restricted</h3></div>' +
      '<div class="nd-blk">' + mk(m, "③") + '<p class="nd-b">You are listed in the National Database of Restricted Persons (NDRP) and are prohibited from gambling.</p></div>' +
      '<div class="nd-blk">' + mk(m, "④") + '<p class="nd-p">If you believe that this is an error,<br>please contact BB Wave Inc. <a class="nd-cs" href="#" data-act="cs" data-dev="D07">Customer Service</a> for assistance.</p></div>' +
      '<div class="nd-blk">' + mk(m, "⑤") + '<a class="nd-ct" href="#" data-act="tel" data-dev="D08"><i>✆</i>' + TEL + '</a>' +
      '<a class="nd-ct" href="#" data-act="mail" data-dev="D08"><i>✉</i>' + MAIL + '</a></div>' +
      '<div class="nd-blk">' + mk(m, "⑥") + '<p class="nd-p">For concerns about withdrawals, account access, account verification, transactions, and other account-related matters, please contact us at <b>' + TEL + '</b> or <a class="nd-cs" href="#" data-act="cs" data-dev="D07">Live Chat</a>.</p></div>' +
      '<div class="nd-blk">' + mk(m, "⑦") + '<button type="button" class="nd-ok" data-act="ok" data-dev="D05">OK</button></div>' +
      '<div class="nd-blk nd-help">' + mk(m, "⑧") + "<b>Support and Help for Problem Gambling</b>" +
      "<p>Bridges of Hope Drugs and Alcohol Rehabilitation Foundation, Inc.<br>#364 Aguirre Ave., BF Homes, Parañaque City, Metro Manila</p>" +
      "<p>✆ (02) 622 0193 / 0917 509 8826 / help@bridgesofhope.com.ph</p><p><a class=\"nd-cs\" href=\"#\" data-act=\"web\"><u>www.bridgesofhope.com.ph</u></a></p></div>" +
      '<div class="nd-blk">' + mk(m, "⑨") + '<div class="nd-logos"><span class="nd-bd pg">PAGCOR</span><span class="nd-bd a21">21</span>' +
      '<span class="nd-txt21">GAMBLING CAN BE ADDICTIVE<br>KNOW WHEN TO STOP</span><span class="nd-npgh"><b>NPGH</b>NATIONAL PROBLEM<br>GAMBLING HELPLINE</span>' +
      '<span class="nd-need">Need Help? Call us at<br>(02) 8248-9568</span></div>' +
      '<p class="nd-fine">Free, confidential, non-judgement support for anyone affected by gambling, including family and friends.</p>' +
      '<div class="nd-foot"><div><span>For player exclusion concerns</span><b>RGD_exclusion@pagcor.ph</b></div><div><span>For other responsible gaming concerns</span><b>RGD@pagcor.ph</b></div>' + logo(o.site, true) + "</div></div>" +
      "</div>";
  }

  function ensureCss() {
    if (document.getElementById("nd-css")) return;
    var s = document.createElement("style"); s.id = "nd-css"; s.textContent = CSS; document.head.appendChild(s);
  }

  window.NDRP_POPUP = {
    show: function (o) {
      o = o || {}; ensureCss(); this.hide();
      var app = document.querySelector(".app"); if (!app) return;
      var ov = document.createElement("div"); ov.className = "nd-ov"; ov.id = "ndOv";
      ov.innerHTML = html(o);
      /* 点蒙层不关闭；只有 OK 和 × 触发退出，其他是联系方式点击 */
      ov.addEventListener("click", function (e) {
        var a = e.target.closest("[data-act]"); if (!a) return;
        e.preventDefault(); if (o.onAction) o.onAction(a.dataset.act);
      });
      app.appendChild(ov);
      var x = ov.querySelector(".nd-x"); if (x) x.focus({ preventScroll: true });
    },
    hide: function () { var ov = document.getElementById("ndOv"); if (ov) ov.remove(); }
  };
})();
