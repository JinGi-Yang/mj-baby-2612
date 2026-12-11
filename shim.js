// GitHub Pages용 읽기 전용 모드: Claude API(window.claude)를 card.json으로 대신합니다.
(function () {
  window.__VIEWONLY = true;
  window.__NOHFOLD = true;
  window.__FLATSHEET = true; // 편지지 판 높이를 맞춰 이음새 턱 제거 // 종이 가운데 가로 접힘선 제거
  var data = fetch('card.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .catch(function () { return {}; })
    .then(function (d) {
      d = d || {};
      var notes = Array.isArray(d.notes) ? d.notes : [];
      window.__CARD = d;
      return { design: d.design || 'birthday', notes: notes.map(function (n, i) {
        return { id: 'n' + i, name: (n && n.name) || '', items: (n && Array.isArray(n.items)) ? n.items : [] };
      }) };
    });

  // card.json의 title / copy / photo 적용 (디자인 결정 직후 app.js가 호출)
  window.__applyCard = function (ms) {
    return data.then(function () {
      var d = window.__CARD || {};
      if (d.title) ms.title = d.title;
      if (d.sheetEdge != null) ms.sheetEdge = d.sheetEdge;
      if (d.copy && ms.copy) Object.assign(ms.copy, d.copy);
      if (d.copy && d.copy.encore && ms.ui) ms.ui.encore = d.copy.encore;
      var p = d.photo;
      if (!p || !p.src) return;
      var cap = p.caption || '';
      return Promise.all([
        new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = p.src; }),
        document.fonts.load('48px "Nanum Pen Script"', cap || '가').catch(function () {})
      ]).then(function (r) {
        var im = r[0]; if (!im) return;
        var cx = p.x || 720, cy = p.y || 470, W = p.w || 330, H = W * 4 / 3, pad = W * 0.055, bot = W * 0.24, rot = (p.rotate == null ? -2.5 : p.rotate) * Math.PI / 180;
        var fw = W + pad * 2, fh = H + pad + bot;
        window.__PHOTORECT = [cx - fw / 2 - 10, cy - fh / 2 - 10, cx + fw / 2 + 10, cy + fh / 2 + 10];
        var orig = ms.printSheet;
        ms.printSheet = function (c, e, t) {
          orig.call(this, c, e, t);
          c.save(); c.scale(e, e); c.translate(cx, cy); c.rotate(rot);
          c.shadowColor = 'rgba(60,40,20,.28)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
          c.fillStyle = '#fffdf8'; c.fillRect(-fw / 2, -fh / 2, fw, fh);
          c.shadowColor = 'transparent';
          var s = Math.max(W / im.width, H / im.height), iw = im.width * s, ih = im.height * s;
          c.save(); c.beginPath(); c.rect(-W / 2, -fh / 2 + pad, W, H); c.clip();
          c.drawImage(im, -iw / 2, -fh / 2 + pad + (H - ih) / 2, iw, ih); c.restore();
          if (cap) { c.fillStyle = '#5a4636'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.font = Math.round(bot * 0.46) + 'px "Nanum Pen Script", cursive'; c.fillText(cap, 0, fh / 2 - bot / 2); }
          c.fillStyle = 'rgba(248,183,194,.75)';
          [[-fw / 2 + 30, -fh / 2, -0.6], [fw / 2 - 30, -fh / 2, 0.6]].forEach(function (q) { c.save(); c.translate(q[0], q[1]); c.rotate(q[2]); c.fillRect(-42, -13, 84, 26); c.restore(); });
          c.restore();
        };
      });
    });
  };
  var denied = function () { var e = new Error('read-only'); e.code = 'permission_denied'; return Promise.reject(e); };
  var db = {
    collection: function () {
      return { onSnapshot: function (cb) {
        data.then(function (d) {
          cb({ metadata: { fromCache: false }, docChanges: function () {
            return d.notes.map(function (n) { return { type: 'added', doc: { id: n.id, data: function () { return { items: n.items }; } } }; });
          } });
        });
        return function () {};
      } };
    },
    doc: function (path) {
      return {
        get: function () {
          return data.then(function (d) {
            if (path === 'card/config') return { exists: true, data: function () { return { design: d.design }; } };
            return { exists: false, data: function () { return {}; } };
          });
        },
        set: denied, delete: denied
      };
    }
  };
  var user = {
    id: function () { return Promise.resolve('__viewer__'); },
    can: function () { return Promise.resolve(false); },
    isOwner: function () { return Promise.resolve(false); },
    canEdit: function () { return Promise.resolve(false); },
    profiles: function (ids) {
      return data.then(function (d) {
        var out = {};
        ids.forEach(function (id) { var n = d.notes.find(function (x) { return x.id === id; }); out[id] = { name: n ? n.name : '' }; });
        return out;
      });
    }
  };
  window.claude = { use: function (k) { return Promise.resolve(k === 'db' ? db : k === 'user' ? user : null); } };
})();
