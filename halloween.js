/* ハロウィンの飾り（2026年10月31日まで・11月1日になったら自動で出なくなる）
   今のデザインには触らず、画面の上に薄く重ねるだけ。クリックの邪魔はしない。 */
(function () {
  "use strict";
  var END = new Date("2026-11-01T00:00:00+09:00");
  if (new Date() >= END) return;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var bat = '<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M32 10c-2-4-5-5-7-4 1 2 0 4-2 4-3 0-4-3-8-3-4 0-8 3-15 10 5-1 8 0 10 3 2-3 5-3 7-1 2-3 5-3 7 0 2-2 5-4 8-4s6 2 8 4c2-3 5-3 7 0 2-2 5-2 7 1 2-3 5-4 10-3-7-7-11-10-15-10-4 0-5 3-8 3-2 0-3-2-2-4-2-1-5 0-7 4z" fill="currentColor"/></svg>';
  var pumpkin = '<svg viewBox="0 0 80 72" aria-hidden="true"><path d="M38 14c0-6 3-11 9-13l2 4c-4 2-6 5-6 9z" fill="#4E7A2F"/><ellipse cx="22" cy="42" rx="20" ry="27" fill="#E8781E"/><ellipse cx="58" cy="42" rx="20" ry="27" fill="#E8781E"/><ellipse cx="40" cy="42" rx="20" ry="29" fill="#F28C28"/><path d="M24 34l8 6H20zM56 34l4 6H48zM22 52c6 6 30 6 36 0-4 9-32 9-36 0z" fill="#3A1C00"/><path d="M35 52h4v4h-4zM43 52h4v4h-4z" fill="#F28C28"/></svg>';
  var ghost = '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M24 2C12 2 4 11 4 24v30l7-6 6 6 7-6 7 6 6-6 7 6V24C44 11 36 2 24 2z" fill="#fff" fill-opacity=".92"/><circle cx="17" cy="23" r="3.5" fill="#2A2140"/><circle cx="31" cy="23" r="3.5" fill="#2A2140"/><ellipse cx="24" cy="33" rx="4" ry="5" fill="#2A2140"/></svg>';
  var spider = '<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#2A2140" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M14 18L3 10M14 21L2 21M14 24L3 32M26 18l11-8M26 21h12M26 24l11 8"/></g><ellipse cx="20" cy="21" rx="8" ry="9" fill="#2A2140"/><circle cx="17" cy="19" r="1.6" fill="#F28C28"/><circle cx="23" cy="19" r="1.6" fill="#F28C28"/></svg>';

  var css =
    ".hw{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden}" +
    /* 画面のふちだけ、ほんのりオレンジと紫（真ん中のデザインはそのまま） */
    ".hw-glow{position:absolute;inset:0;box-shadow:inset 0 0 120px rgba(242,140,40,.16),inset 0 0 260px rgba(106,61,154,.12)}" +
    ".hw-bat{position:absolute;left:-80px;width:46px;color:#3B2457;opacity:.7;filter:drop-shadow(0 0 4px rgba(255,170,80,.75));animation:hwFly linear infinite}" +
    ".hw-bat svg{display:block;width:100%;animation:hwFlap .35s ease-in-out infinite alternate;transform-origin:50% 40%}" +
    "@keyframes hwFly{0%{transform:translate(0,0)}25%{transform:translate(28vw,-40px)}50%{transform:translate(55vw,20px)}75%{transform:translate(82vw,-30px)}100%{transform:translate(calc(100vw + 160px),10px)}}" +
    "@keyframes hwFlap{from{transform:scaleY(1)}to{transform:scaleY(.45)}}" +
    ".hw-spider{position:absolute;top:0;right:9%;width:2px;height:120px;background:linear-gradient(#bbb,#888);transform-origin:top center;animation:hwSwing 4s ease-in-out infinite}" +
    ".hw-spider svg{position:absolute;bottom:-26px;left:-17px;width:36px}" +
    "@keyframes hwSwing{0%,100%{transform:rotate(-8deg);height:110px}50%{transform:rotate(8deg);height:150px}}" +
    ".hw-pumpkin{position:absolute;right:14px;bottom:86px;width:58px;animation:hwBob 3s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}" +
    ".hw-pumpkin::after{content:'';position:absolute;inset:30% 22% 18%;border-radius:50%;background:radial-gradient(rgba(255,214,90,.55),transparent 70%);animation:hwCandle 1.6s ease-in-out infinite;mix-blend-mode:screen}" +
    "@keyframes hwBob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}" +
    "@keyframes hwCandle{0%,100%{opacity:.4}50%{opacity:1}}" +
    ".hw-ghost{position:absolute;right:-70px;top:38%;width:44px;opacity:.6;animation:hwGhost 26s ease-in-out infinite 6s;filter:drop-shadow(0 4px 8px rgba(0,0,0,.2))}" +
    "@keyframes hwGhost{0%{transform:translate(0,0);opacity:0}6%{opacity:.6}25%{transform:translate(-30vw,-30px)}50%{transform:translate(-60vw,20px)}75%{transform:translate(-90vw,-20px);opacity:.6}82%,100%{transform:translate(calc(-100vw - 120px),0);opacity:0}}" +
    ".hw-tag{position:absolute;right:80px;bottom:112px;font:700 12px/1.3 'Noto Sans JP',sans-serif;color:#fff;background:#6A3D9A;padding:4px 10px;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,.25);animation:hwTag 6s ease-in-out infinite}" +
    "@keyframes hwTag{0%,60%,100%{opacity:0;transform:translateY(6px)}10%,50%{opacity:1;transform:none}}" +
    "@media(max-width:767px){.hw-bat{width:34px}.hw-pumpkin{width:46px;bottom:74px;right:10px}.hw-tag{right:62px;bottom:96px}.hw-spider{right:6%}.hw-glow{box-shadow:inset 0 0 70px rgba(242,140,40,.16),inset 0 0 150px rgba(106,61,154,.12)}}" +
    "@media print{.hw{display:none}}" +
    (still ? ".hw *{animation:none!important}.hw-bat,.hw-ghost{display:none}" : "");

  function start() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var hw = document.createElement("div");
    hw.className = "hw";
    hw.setAttribute("aria-hidden", "true");
    var html = '<div class="hw-glow"></div>';
    var bats = [[14, 22, 0], [26, 30, -9], [9, 26, -17], [34, 34, -5]];
    bats.forEach(function (b) {
      html += '<div class="hw-bat" style="top:' + b[0] + "%;animation-duration:" + b[1] + "s;animation-delay:" + b[2] + 's">' + bat + "</div>";
    });
    html += '<div class="hw-spider">' + spider + "</div>";
    html += '<div class="hw-ghost">' + ghost + "</div>";
    html += '<div class="hw-pumpkin">' + pumpkin + "</div>";
    html += '<div class="hw-tag">ハッピーハロウィン 🎃</div>';
    hw.innerHTML = html;
    document.body.appendChild(hw);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
