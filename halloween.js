/* ハロウィンの飾り（2026年10月31日まで・11月1日になったら自動で出なくなる）
   今のデザインには触らず、背景の模様として薄く敷くだけ。文字の上を飛び回るものは置かない。クリックの邪魔はしない。 */
(function () {
  "use strict";
  var END = new Date("2026-11-01T00:00:00+09:00");
  if (new Date() >= END) return;
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 背景の模様（コウモリ・かぼちゃ・星・月）。1枚のタイルを敷きつめる
  var tile = '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360">' +
    '<g fill="#5B3A86"><path d="M60 52c-2-4-5-5-7-4 1 2 0 4-2 4-3 0-4-3-8-3-4 0-8 3-15 10 5-1 8 0 10 3 2-3 5-3 7-1 2-3 5-3 7 0 2-2 5-4 8-4s6 2 8 4c2-3 5-3 7 0 2-2 5-2 7 1 2-3 5-4 10-3-7-7-11-10-15-10-4 0-5 3-8 3-2 0-3-2-2-4-2-1-5 0-7 4z"/>' +
    '<path transform="translate(190 230) scale(.7)" d="M32 10c-2-4-5-5-7-4 1 2 0 4-2 4-3 0-4-3-8-3-4 0-8 3-15 10 5-1 8 0 10 3 2-3 5-3 7-1 2-3 5-3 7 0 2-2 5-4 8-4s6 2 8 4c2-3 5-3 7 0 2-2 5-2 7 1 2-3 5-4 10-3-7-7-11-10-15-10-4 0-5 3-8 3-2 0-3-2-2-4-2-1-5 0-7 4z"/></g>' +
    '<g transform="translate(230 70)"><path d="M18 6c0-3 1-5 4-6l1 2c-2 1-3 2-3 4z" fill="#4E7A2F"/><ellipse cx="11" cy="19" rx="10" ry="12" fill="#E8781E"/><ellipse cx="25" cy="19" rx="10" ry="12" fill="#E8781E"/><ellipse cx="18" cy="19" rx="10" ry="13" fill="#F28C28"/></g>' +
    '<g transform="translate(70 250) scale(.8)"><path d="M18 6c0-3 1-5 4-6l1 2c-2 1-3 2-3 4z" fill="#4E7A2F"/><ellipse cx="11" cy="19" rx="10" ry="12" fill="#E8781E"/><ellipse cx="25" cy="19" rx="10" ry="12" fill="#E8781E"/><ellipse cx="18" cy="19" rx="10" ry="13" fill="#F28C28"/></g>' +
    '<g fill="#F2B544"><path d="M160 150l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><circle cx="320" cy="170" r="3"/><circle cx="30" cy="160" r="2.5"/><circle cx="290" cy="320" r="2.5"/></g>' +
    '<path d="M330 20a16 16 0 1 0 12 26 13 13 0 1 1-12-26z" fill="#F2B544"/></svg>';
  var tileUrl = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(tile) + '")';

  // 四すみのクモの巣（動かない）
  var web = '<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#8A7AA8" stroke-width="1.2" fill="none" opacity=".9">' +
    '<path d="M0 0L120 120M0 0L120 60M0 0L60 120M0 0L120 15M0 0L15 120"/>' +
    '<path d="M0 28Q14 22 28 0M0 56Q30 46 56 0M0 86Q46 70 86 0M0 116Q62 94 116 0"/></g>' +
    '<g transform="translate(78 58)"><path d="M0 -40V0" stroke="#8A7AA8" stroke-width="1"/><ellipse cx="0" cy="6" rx="6" ry="7" fill="#2A2140"/><g stroke="#2A2140" stroke-width="1.6" stroke-linecap="round"><path d="M-5 3l-8-5M-5 6h-9M-5 9l-8 5M5 3l8-5M5 6h9M5 9l8 5"/></g></g></svg>';
  var pumpkin = '<svg viewBox="0 0 80 72" aria-hidden="true"><path d="M38 14c0-6 3-11 9-13l2 4c-4 2-6 5-6 9z" fill="#4E7A2F"/><ellipse cx="22" cy="42" rx="20" ry="27" fill="#E8781E"/><ellipse cx="58" cy="42" rx="20" ry="27" fill="#E8781E"/><ellipse cx="40" cy="42" rx="20" ry="29" fill="#F28C28"/><path d="M24 34l8 6H20zM56 34l4 6H48zM22 52c6 6 30 6 36 0-4 9-32 9-36 0z" fill="#3A1C00"/><path d="M35 52h4v4h-4zM43 52h4v4h-4z" fill="#F28C28"/></svg>';

  var css =
    ".hw{position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden}" +
    /* 模様は壁紙くらいの薄さ。文字は普通に読める */
    ".hw-wall{position:absolute;inset:-360px 0 0 0;background-image:" + tileUrl + ";background-size:360px 360px;opacity:.07;animation:hwDrift 160s linear infinite}" +
    "@keyframes hwDrift{to{transform:translateY(360px)}}" +
    /* 画面のふちだけ、ほんのりオレンジと紫 */
    ".hw-glow{position:absolute;inset:0;box-shadow:inset 0 0 120px rgba(242,140,40,.15),inset 0 0 260px rgba(106,61,154,.11)}" +
    ".hw-web{position:absolute;top:56px;width:120px;opacity:.55}" +
    ".hw-web.l{left:0}.hw-web.r{right:0;transform:scaleX(-1)}" +
    ".hw-pumpkin{position:absolute;right:14px;bottom:86px;width:54px;animation:hwBob 4s ease-in-out infinite;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}" +
    ".hw-pumpkin::after{content:'';position:absolute;inset:30% 22% 18%;border-radius:50%;background:radial-gradient(rgba(255,214,90,.55),transparent 70%);animation:hwCandle 1.6s ease-in-out infinite;mix-blend-mode:screen}" +
    "@keyframes hwBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}" +
    "@keyframes hwCandle{0%,100%{opacity:.4}50%{opacity:1}}" +
    ".hw-tag{position:absolute;right:76px;bottom:104px;font:700 12px/1.3 'Noto Sans JP',sans-serif;color:#fff;background:#6A3D9A;padding:4px 10px;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,.25);animation:hwTag 8s ease-in-out infinite}" +
    "@keyframes hwTag{0%,60%,100%{opacity:0;transform:translateY(6px)}10%,50%{opacity:1;transform:none}}" +
    "@media(max-width:767px){.hw-web{width:80px}.hw-pumpkin{width:44px;bottom:74px;right:10px}.hw-tag{right:58px;bottom:88px}.hw-glow{box-shadow:inset 0 0 70px rgba(242,140,40,.15),inset 0 0 150px rgba(106,61,154,.11)}}" +
    "@media print{.hw{display:none}}" +
    (still ? ".hw *{animation:none!important}" : "");

  function start() {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var hw = document.createElement("div");
    hw.className = "hw";
    hw.setAttribute("aria-hidden", "true");
    hw.innerHTML = '<div class="hw-wall"></div><div class="hw-glow"></div>' +
      '<div class="hw-web l">' + web + '</div><div class="hw-web r">' + web + "</div>" +
      '<div class="hw-pumpkin">' + pumpkin + '</div><div class="hw-tag">ハッピーハロウィン 🎃</div>';
    document.body.appendChild(hw);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
