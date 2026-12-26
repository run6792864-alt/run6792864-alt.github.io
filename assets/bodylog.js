/* 몸 상태 기록 (2026-12-26 트레이너 "회원들 몸상태 기록하는 페이지")
   선생님 폰(COACH_MODE)에서만 — 회원님 폰·PT 안내서엔 안 보임.
   저장: 출석 창고 범용 저장소의 비공개 이름(coach:…) — 선생님 열쇠로만 읽기·쓰기. 공개 저장소(GitHub)엔 아무것도 안 올라감.
     coach:bl:<회원주소>:list          = [{id, d:"YYYY-MM-DD", parts:[{p:"허리", s:"L"|"R"|"B"}], pain:0~10, memo, imgs:[사진id]}] (최신이 앞)
     coach:bli:<회원주소>:<사진id>      = "data:image/jpeg;base64,…" (폰에서 줄여서 38KB 아래) */
(function () {
  var PARTS = ["목", "어깨", "등", "허리", "골반·엉덩이", "고관절", "무릎", "발목", "팔꿈치", "손목", "기타"];
  var SIDE = { L: "왼쪽", R: "오른쪽", B: "양쪽" };
  var css = '' +
    '.bl-wrap{padding:4px 0 40px}.bl-top{background:var(--ink,#1A1A1A);color:#fff;border-radius:22px;padding:18px 18px 16px;margin:6px 0 14px;position:relative;overflow:hidden}' +
    '.bl-top small{display:inline-block;font-size:11px;letter-spacing:.12em;color:#C9A24A;font-weight:800}.bl-top h2{margin:6px 0 4px;font-size:22px}.bl-top p{margin:0;font-size:13px;opacity:.8;line-height:1.5}' +
    '.bl-lock{display:inline-flex;align-items:center;gap:5px;margin-top:10px;font-size:12px;background:rgba(201,162,74,.18);color:#E8CF8E;padding:5px 10px;border-radius:99px}' +
    '.bl-add{width:100%;border:0;border-radius:16px;background:#C9A24A;color:#1A1A1A;font-weight:800;font-size:16px;padding:15px;margin:0 0 14px;cursor:pointer}' +
    '.bl-card{background:#fff;border-radius:18px;padding:14px 14px 12px;margin:0 0 12px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 6px 20px rgba(0,0,0,.05)}' +
    '.bl-h{display:flex;align-items:center;justify-content:space-between;gap:8px}.bl-d{font-weight:800;font-size:15px}.bl-d em{font-style:normal;font-weight:600;color:#8a8478;font-size:12px;margin-left:6px}' +
    '.bl-btns{display:flex;gap:6px}.bl-btns button{border:1px solid #e6e0d4;background:#faf8f3;border-radius:10px;font-size:12px;padding:5px 9px;cursor:pointer}.bl-btns .warn{color:#c62828;border-color:#f3c6c6;background:#fff5f5}' +
    '.bl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.bl-chip{font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:99px;background:#f4efe3;color:#5b4a1f}' +
    '.bl-pain{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:12.5px;color:#6b6458}.bl-bar{flex:1;height:8px;border-radius:9px;background:#eee8dc;overflow:hidden}.bl-bar i{display:block;height:100%;border-radius:9px}' +
    '.bl-memo{margin:10px 0 0;font-size:14px;line-height:1.55;white-space:pre-wrap;color:#2a2620}' +
    '.bl-imgs{display:flex;gap:8px;margin:10px 0 0;overflow-x:auto}.bl-imgs .bl-im{flex:0 0 auto;width:96px;height:96px;border-radius:12px;background:#eee8dc center/cover no-repeat;border:0;cursor:pointer}' +
    '.bl-empty{text-align:center;color:#8a8478;font-size:14px;padding:26px 10px;background:#fff;border-radius:18px}' +
    '.bl-trend{background:#fff;border-radius:18px;padding:14px;margin:0 0 14px}.bl-trend b{font-size:14px}.bl-trend svg{display:block;width:100%;height:90px;margin-top:6px}' +
    '.bl-msg{text-align:center;font-size:13px;color:#8a8478;padding:12px}' +
    '.blf label{display:block;font-size:13px;font-weight:700;margin:0 0 12px}.blf label small{font-weight:500;color:#8a8478;margin-left:4px}' +
    '.blf input[type=date],.blf textarea,.blf input[type=password]{display:block;width:100%;box-sizing:border-box;margin-top:6px;border:1px solid #e0d9cb;border-radius:12px;padding:10px;font:inherit;font-weight:500;background:#fff}' +
    '.blf .pp{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.blf .pp button{border:1px solid #e0d9cb;background:#fff;border-radius:99px;padding:7px 11px;font:inherit;font-size:13px;font-weight:600;cursor:pointer}' +
    '.blf .pp button.on{background:#1A1A1A;color:#fff;border-color:#1A1A1A}.blf .pp button.on.L::after{content:" · 왼쪽"}.blf .pp button.on.R::after{content:" · 오른쪽"}.blf .pp button.on.B::after{content:" · 양쪽"}' +
    '.blf .hint{font-size:11.5px;color:#8a8478;font-weight:500;margin-top:5px}.blf .painv{font-size:20px;font-weight:800;margin-left:6px}' +
    '.blf input[type=range]{width:100%;margin-top:8px;accent-color:#C9A24A}' +
    '.blf .ph{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.blf .ph .t{width:72px;height:72px;border-radius:10px;background:#eee center/cover;position:relative}.blf .ph .t b{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;background:#1A1A1A;color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.blf .ph label.add{width:72px;height:72px;border:1.5px dashed #cfc6b3;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:26px;color:#a89f8c;margin:0;cursor:pointer}' +
    '.bl-map{display:block;width:100%;max-width:340px;height:auto;margin:8px auto 0;background:#fff;border-radius:14px}' +
    '.bl-pub{background:#fff8e6;border:1px solid #ecd9a3;border-radius:16px;padding:14px;margin:0 0 14px}.bl-pub b{font-size:14px}.bl-pub p{font-size:12.5px;line-height:1.5;color:#6b5a2a;margin:6px 0 8px}' +
    '.bl-pub code{display:block;word-break:break-all;font-size:11px;background:#fff;border-radius:10px;padding:8px;color:#333;user-select:all}.bl-pub button{margin-top:8px;border:0;border-radius:10px;background:#1A1A1A;color:#fff;font-weight:700;padding:8px 12px}' +
    '.bl-view{position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:9999;display:flex;align-items:center;justify-content:center}.bl-view img{max-width:96vw;max-height:90vh;border-radius:8px}';

  function painColor(v) { return v >= 7 ? "#e53935" : v >= 4 ? "#fb8c00" : "#43a047"; }
  function today() { var n = new Date(); return n.getFullYear() + "-" + ("0" + (n.getMonth() + 1)).slice(-2) + "-" + ("0" + n.getDate()).slice(-2); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function dLabel(d) { var t = new Date(d + "T00:00:00"); return (t.getMonth() + 1) + "월 " + t.getDate() + "일 (" + "일월화수목금토"[t.getDay()] + ")"; }

  /* 사진 줄이기: 긴 변 900→ 줄여 가며 38KB 아래 JPEG */
  function shrink(file) {
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        URL.revokeObjectURL(url);
        var sizes = [900, 760, 640, 540, 460], qs = [0.72, 0.62, 0.52, 0.45];
        for (var i = 0; i < sizes.length; i++) for (var j = 0; j < qs.length; j++) {
          var s = Math.min(1, sizes[i] / Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          var u = c.toDataURL("image/jpeg", qs[j]);
          if (u.length < 38000) return ok(u);
        }
        no(new Error("big"));
      };
      im.onerror = function () { URL.revokeObjectURL(url); no(new Error("img")); };
      im.src = url;
    });
  }

  /* 몸 그림: 앞·뒤 실루엣에 불편한 곳 점 표시. 뒤 그림은 회원 왼쪽 = 그림 왼쪽, 앞 그림은 회원 왼쪽 = 그림 오른쪽 */
  var BACK = { "목": [0, 78], "등": [38, 175], "허리": [30, 252], "골반·엉덩이": [42, 300] };
  var FRONT = { "어깨": [86, 138], "팔꿈치": [112, 245], "손목": [136, 328], "고관절": [40, 302], "무릎": [32, 495], "발목": [20, 655] };
  var IMG_BASE = "";
  function bodyMap(parts, pain, sex) {
    var col = typeof pain === "number" ? painColor(pain) : "#e53935", dots = "";
    (parts || []).forEach(function (p) {
      var sides = p.s === "L" ? ["L"] : p.s === "R" ? ["R"] : ["L", "R"];
      var b = BACK[p.p], f = FRONT[p.p];
      sides.forEach(function (sd) {
        if (b) dots += dot(608 + (b[0] ? (sd === "L" ? -b[0] : b[0]) : 0), b[1]);
        if (f) dots += dot(200 + (sd === "L" ? f[0] : -f[0]), f[1]);
      });
    });
    function dot(x, y) {
      return '<circle cx="' + x + '" cy="' + y + '" r="34" fill="url(#blg)"><animate attributeName="r" values="26;42;26" dur="2.4s" repeatCount="indefinite"/></circle>' +
        '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + col + '" stroke="#fff" stroke-width="4"/>';
    }
    return '<svg class="bl-map" viewBox="0 0 810 765" role="img" aria-label="불편한 곳 그림"><defs><radialGradient id="blg"><stop offset="0" stop-color="' + col + '" stop-opacity=".55"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient></defs>' +
      '<image href="' + IMG_BASE + 'muscle/' + (sex === "M" ? "M" : "F") + '/base.png" x="0" y="0" width="810" height="765"/>' + dots + '</svg>';
  }
  /* 수업 때 보내준 몸 상태(Claude가 data.js bl_enc 에 넣음)는 암호화돼 있음 — 공개 저장소에선 못 읽고, 선생님 폰만 풂.
     열쇠 한 쌍(ECDH P-256): 비밀 열쇠는 창고 비공개 저장소 coach:blkey(선생님 열쇠로만), 공개 열쇠는 assets/blpub.json(Claude가 암호화할 때 씀) */
  function b64d(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function b64e(u) { var s = ""; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
  function decryptAll(priv, enc) {
    var C = window.crypto && window.crypto.subtle; if (!C) return Promise.resolve([]);
    return C.importKey("jwk", priv, { name: "ECDH", namedCurve: "P-256" }, false, ["deriveKey"]).then(function (pk) {
      return Promise.all((enc || []).map(function (x) {
        var raw = b64d(x.e), eph = raw.slice(0, 65), iv = raw.slice(65, 77), ct = raw.slice(77);
        return C.importKey("raw", eph, { name: "ECDH", namedCurve: "P-256" }, false, []).then(function (ek) {
          return C.deriveKey({ name: "ECDH", public: ek }, pk, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
        }).then(function (k) { return C.decrypt({ name: "AES-GCM", iv: iv }, k, ct); })
          .then(function (pt) { var r = JSON.parse(new TextDecoder().decode(pt)); r.id = x.id; r.d = r.d || x.d; r.cls = 1; return r; })
          .catch(function () { return null; });
      }));
    }).then(function (L) { return L.filter(Boolean); });
  }
  function mount(root, o) {
    IMG_BASE = o.base || "../../assets/";
    if (!document.getElementById("blCss")) { var st = document.createElement("style"); st.id = "blCss"; st.textContent = css; document.head.appendChild(st); }
    var esc = o.esc, SL = o.slug, LK = "coach:bl:" + SL + ":list", IK = "coach:bli:" + SL + ":", LS = "ptnote:" + SL + ":bl";
    var list = null, imgCache = {}, err = "", openL = (o.open || []).map(function (r, i) { var x = JSON.parse(JSON.stringify(r)); x.id = x.id || ("o" + i); x.cls = 1; return x; }), cls = openL.slice(), pubShow = "";
    try { list = JSON.parse(localStorage.getItem(LS) || "null"); } catch (e) {}

    function needKey(cb) {
      var k = o.key(); if (k) return cb(k);
      var sh = o.sheet("선생님 열쇠", '<div class="blf"><label>열쇠 <small>처음 한 번만</small><input id="blKey" type="password" autocomplete="off"></label></div>', function (s) {
        var v = (s.querySelector("#blKey").value || "").trim(); if (!v) return "열쇠를 넣어 주세요";
        try { localStorage.setItem("ptkey", v); } catch (e) {} s.close(); cb(v); return true;
      }, "확인");
      var i = sh.querySelector("#blKey"); if (i) i.focus();
    }
    function load() {
      if (!o.key()) { list = []; draw(); return; }   /* 열쇠 없는 폰: 수업 기록만 보여 주고, 직접 기록할 때 열쇠를 물어봄 */
      needKey(function (key) {
        o.post({ a: "kv_get", key: key, prefix: LK }).then(function (j) {
          if (!j || !j.ok) { err = j && j.error === "key" ? "선생님 열쇠가 맞지 않아요" : "불러오지 못했어요"; if (j && j.error === "key") { try { localStorage.removeItem("ptkey"); } catch (e) {} } draw(); return; }
          list = Array.isArray(j.kv && j.kv[LK]) ? j.kv[LK] : []; err = "";
          try { localStorage.setItem(LS, JSON.stringify(list)); } catch (e) {}
          draw(); keySetup(key);
        }).catch(function () { err = "인터넷 연결을 확인해 주세요"; draw(); });
      });
    }
    function keySetup(key) {
      o.post({ a: "kv_get", key: key, prefix: "coach:blkey" }).then(function (j) {
        var kp = j && j.ok && j.kv && j.kv["coach:blkey"];
        if (kp && kp.priv) return useKey(kp);
        var C = window.crypto && window.crypto.subtle; if (!C) return;
        C.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveKey"]).then(function (p) {
          return Promise.all([C.exportKey("jwk", p.privateKey), C.exportKey("raw", p.publicKey)]);
        }).then(function (a) {
          var nk = { priv: a[0], pub: b64e(a[1]) };
          return o.post({ a: "kv_set", key: key, k: "coach:blkey", v: nk }).then(function (r) { if (r && r.ok) useKey(nk); });
        }).catch(function () {});
      }).catch(function () {});
    }
    function useKey(kp) {
      fetch(o.base + "blpub.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (pj) {
        pubShow = pj && pj.pub === kp.pub ? "" : kp.pub;
        return decryptAll(kp.priv, o.enc);
      }).then(function (L) { cls = openL.concat(L || []); draw(); });
    }
    function all() {
      var L = (list || []).concat(cls);
      L.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
      return L;
    }
    function trend() {
      var L = all().slice().reverse().filter(function (r) { return typeof r.pain === "number"; });
      if (L.length < 2) return "";
      var W = 320, H = 90, n = L.length, pts = L.map(function (r, i) { return [14 + i * (W - 28) / (n - 1), 10 + (10 - r.pain) * (H - 26) / 10]; });
      return '<div class="bl-trend"><b>통증 흐름</b> <small style="color:#8a8478">0 = 안 아픔 · 10 = 많이 아픔</small><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">' +
        '<polyline fill="none" stroke="#C9A24A" stroke-width="2.5" stroke-linejoin="round" points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '"/>' +
        pts.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + painColor(L[i].pain) + '"/><text x="' + p[0] + '" y="' + (H - 2) + '" font-size="9" text-anchor="middle" fill="#8a8478">' + L[i].d.slice(5).replace("-", "/") + '</text>'; }).join("") + '</svg></div>';
    }
    function card(r) {
      return '<div class="bl-card" data-id="' + esc(r.id) + '"><div class="bl-h"><span class="bl-d">' + dLabel(r.d) + (r.cls ? '<em>수업 기록</em>' : '') + '</span>' + (r.cls ? '' : '<span class="bl-btns"><button type="button" data-bl-ed>✎ 고치기</button><button type="button" data-bl-del>삭제</button></span>') + '</div>' +
        (r.parts && r.parts.some(function (p) { return BACK[p.p] || FRONT[p.p]; }) ? bodyMap(r.parts, r.pain, o.sex) : '') +
        (r.parts && r.parts.length ? '<div class="bl-chips">' + r.parts.map(function (p) { return '<span class="bl-chip">' + (p.s ? SIDE[p.s] + ' ' : '') + esc(p.p) + '</span>'; }).join("") + '</div>' : '') +
        (typeof r.pain === "number" ? '<div class="bl-pain">통증 <span class="bl-bar"><i style="width:' + (r.pain * 10) + '%;background:' + painColor(r.pain) + '"></i></span><b>' + r.pain + '</b>/10</div>' : '') +
        (r.memo ? '<p class="bl-memo">' + esc(r.memo) + '</p>' : '') +
        (r.pics && r.pics.length ? '<div class="bl-imgs">' + r.pics.map(function (u, i) { var id = r.id + "_p" + i; imgCache[id] = u; return '<button type="button" class="bl-im" data-bl-img="' + esc(id) + '" style="background-image:url(' + u + ')" aria-label="사진 보기"></button>'; }).join("") + '</div>' : '') +
        (r.imgs && r.imgs.length ? '<div class="bl-imgs">' + r.imgs.map(function (id) { return '<button type="button" class="bl-im" data-bl-img="' + esc(id) + '"' + (imgCache[id] ? ' style="background-image:url(' + imgCache[id] + ')"' : '') + ' aria-label="사진 보기"></button>'; }).join("") + '</div>' : '') + '</div>';
    }
    function draw() {
      var h = '<div class="bl-wrap"><div class="bl-top"><small>BODY CONDITION</small><h2>' + esc(o.name) + ' 회원님 몸 상태</h2><p>수업 전후 몸 상태·불편한 곳·사진을 날짜별로 남겨요.</p><span class="bl-lock">🔒 선생님만 보여요 · 회원님 노트엔 안 나와요</span></div>' +
        '<button type="button" class="bl-add" data-bl-add>+ 오늘 몸 상태 기록하기</button>';
      if (pubShow) h += '<div class="bl-pub"><b>🔐 수업 기록 연결 (한 번만)</b><p>카톡으로 보내 주는 몸 상태를 Claude가 이 페이지에 암호화해서 넣으려면, 아래 글자를 복사해서 Claude 대화창에 붙여 넣어 주세요. 이 글자는 잠그는 용도라 공개돼도 괜찮아요.</p><code>' + esc(pubShow) + '</code><button type="button" data-bl-cp>복사하기</button></div>';
      if (err) h += '<p class="bl-msg">' + esc(err) + ' · <a href="#" data-bl-re>다시 불러오기</a></p>';
      if (list === null && !err && !cls.length) h += '<p class="bl-msg">불러오는 중…</p>';
      else if (!all().length) h += '<div class="bl-empty">아직 기록이 없어요.<br>위 버튼으로 오늘 몸 상태를 남겨 보세요.</div>';
      else h += trend() + all().map(card).join("");
      root.innerHTML = h + '</div>';
      root.querySelectorAll("[data-bl-img]").forEach(function (b) { var id = b.getAttribute("data-bl-img"); if (!imgCache[id] && id.indexOf("_p") < 0) loadImg(id, b); });
    }
    function loadImg(id, el) {
      var key = o.key(); if (!key) return;
      o.post({ a: "kv_get", key: key, prefix: IK + id }).then(function (j) {
        var u = j && j.ok && j.kv && j.kv[IK + id]; if (!u) return;
        imgCache[id] = u; if (el) el.style.backgroundImage = "url(" + u + ")";
      }).catch(function () {});
    }
    function save(newList, imgItems, sh, done) {
      needKey(function (key) {
        var items = {}; items[LK] = newList; Object.keys(imgItems || {}).forEach(function (k) { items[k] = imgItems[k]; });
        if (JSON.stringify(newList).length > 39000) { sh && sh.msg("기록이 너무 많아요 — 오래된 기록을 지워 주세요"); return; }
        sh && sh.msg("저장하는 중…");
        o.post({ a: "kv_set", key: key, items: items }).then(function (j) {
          if (!j || !j.ok) { sh && sh.msg(j && j.error === "key" ? "선생님 열쇠가 맞지 않아요" : j && j.error === "size" ? "사진이 너무 커요" : "저장하지 못했어요. 다시 눌러 주세요"); return; }
          list = newList; try { localStorage.setItem(LS, JSON.stringify(list)); } catch (e) {}
          sh && sh.close(); draw(); done && done();
        }).catch(function () { sh && sh.msg("인터넷 연결을 확인하고 다시 눌러 주세요"); });
      });
    }
    function form(rec) {
      var r = rec || { id: uid(), d: today(), parts: [], pain: 0, memo: "", imgs: [] }, sel = {}, newImgs = {}, keep = (r.imgs || []).slice();
      (r.parts || []).forEach(function (p) { sel[p.p] = p.s || "B"; });
      var sh = o.sheet(rec ? "몸 상태 고치기" : "오늘 몸 상태 기록",
        '<div class="blf"><label>날짜<input type="date" id="blD" value="' + esc(r.d) + '"></label>' +
        '<label>불편한 곳 <small>누를 때마다 왼쪽 → 오른쪽 → 양쪽 → 해제</small><div class="pp" id="blP">' + PARTS.map(function (p) { return '<button type="button" data-p="' + esc(p) + '">' + esc(p) + '</button>'; }).join("") + '</div></label>' +
        '<label>통증 정도 <span class="painv" id="blPv">' + (r.pain || 0) + '</span>/10<input type="range" id="blPain" min="0" max="10" step="1" value="' + (r.pain || 0) + '"><div class="hint">0 = 안 아픔 · 5 = 운동할 때 신경 쓰임 · 10 = 많이 아픔</div></label>' +
        '<label>메모 <small>자세·가동 범위·진단·피할 동작 등</small><textarea id="blM" rows="4" maxlength="600" placeholder="예: 왼쪽 허리 — 앉았다 일어날 때 뻐근. 허리 젖히는 동작 피하기">' + esc(r.memo || "") + '</textarea></label>' +
        '<label>사진 <small>몸 상태·자세 사진 (선생님만 봐요)</small><div class="ph" id="blPh"></div></label></div>',
        function (s) {
          var parts = PARTS.filter(function (p) { return sel[p]; }).map(function (p) { return { p: p, s: sel[p] }; });
          var memo = s.querySelector("#blM").value.trim(), d = s.querySelector("#blD").value || today(), pain = Number(s.querySelector("#blPain").value) || 0;
          if (!parts.length && !memo && !keep.length && !Object.keys(newImgs).length) return "불편한 곳이나 메모를 하나는 적어 주세요";
          var nr = { id: r.id, d: d, parts: parts, pain: pain, memo: memo, imgs: keep.concat(Object.keys(newImgs)) };
          var nl = (list || []).filter(function (x) { return x.id !== r.id; }); nl.push(nr);
          nl.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
          var items = {}; Object.keys(newImgs).forEach(function (id) { items[IK + id] = newImgs[id]; imgCache[id] = newImgs[id]; });
          (r.imgs || []).forEach(function (id) { if (keep.indexOf(id) < 0) items[IK + id] = null; });
          save(nl, items, s);
          return true;
        }, "저장");
      function paintP() { sh.querySelectorAll("#blP button").forEach(function (b) { var v = sel[b.getAttribute("data-p")]; b.className = v ? "on " + v : ""; }); }
      function paintPh() {
        var box = sh.querySelector("#blPh");
        box.innerHTML = keep.map(function (id) { return '<span class="t" style="background-image:url(' + (imgCache[id] || "") + ')"><b data-rm="' + esc(id) + '">×</b></span>'; }).join("") +
          Object.keys(newImgs).map(function (id) { return '<span class="t" style="background-image:url(' + newImgs[id] + ')"><b data-rmn="' + esc(id) + '">×</b></span>'; }).join("") +
          (keep.length + Object.keys(newImgs).length < 6 ? '<label class="add">+<input type="file" accept="image/*" multiple hidden id="blF"></label>' : '');
        var f = box.querySelector("#blF");
        if (f) f.addEventListener("change", function () {
          var fs = Array.prototype.slice.call(f.files || []).slice(0, 6 - keep.length - Object.keys(newImgs).length);
          sh.msg("사진 줄이는 중…");
          Promise.all(fs.map(function (x) { return shrink(x).then(function (u) { newImgs[uid()] = u; }).catch(function () {}); })).then(function () { sh.msg(""); paintPh(); });
        });
      }
      sh.addEventListener("click", function (e) {
        var b = e.target.closest("[data-p]");
        if (b) { var p = b.getAttribute("data-p"), v = sel[p]; sel[p] = !v ? "L" : v === "L" ? "R" : v === "R" ? "B" : ""; if (!sel[p]) delete sel[p]; paintP(); return; }
        var rm = e.target.closest("[data-rm]"); if (rm) { keep = keep.filter(function (x) { return x !== rm.getAttribute("data-rm"); }); paintPh(); return; }
        var rn = e.target.closest("[data-rmn]"); if (rn) { delete newImgs[rn.getAttribute("data-rmn")]; paintPh(); }
      });
      sh.querySelector("#blPain").addEventListener("input", function () { sh.querySelector("#blPv").textContent = this.value; });
      paintP(); paintPh();
    }
    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-bl-add]")) return form(null);
      var cp = e.target.closest("[data-bl-cp]");
      if (cp) { (navigator.clipboard ? navigator.clipboard.writeText(pubShow) : Promise.reject()).then(function () { cp.textContent = "복사했어요 ✓"; }).catch(function () { var r = document.createRange(); r.selectNode(root.querySelector(".bl-pub code")); getSelection().removeAllRanges(); getSelection().addRange(r); cp.textContent = "길게 눌러 복사하세요"; }); return; }
      if (e.target.closest("[data-bl-re]")) { e.preventDefault(); err = ""; list = list || null; draw(); return load(); }
      var c = e.target.closest(".bl-card"), id = c && c.getAttribute("data-id"), r = id && (list || []).filter(function (x) { return x.id === id; })[0];
      if (e.target.closest("[data-bl-ed]") && r) return form(r);
      var del = e.target.closest("[data-bl-del]");
      if (del && r) {
        if (!del.classList.contains("warn")) { del.classList.add("warn"); del.textContent = "한 번 더 누르면 삭제"; return; }
        var items = {}; (r.imgs || []).forEach(function (x) { items[IK + x] = null; });
        save(list.filter(function (x) { return x.id !== id; }), items, null);
        return;
      }
      var im = e.target.closest("[data-bl-img]");
      if (im && imgCache[im.getAttribute("data-bl-img")]) {
        var v = document.createElement("div"); v.className = "bl-view"; v.innerHTML = '<img alt="몸 상태 사진" src="' + imgCache[im.getAttribute("data-bl-img")] + '">';
        v.addEventListener("click", function () { v.remove(); }); document.body.appendChild(v);
      }
    });
    draw(); load();
  }
  window.PTBodyLog = { mount: mount };
})();
