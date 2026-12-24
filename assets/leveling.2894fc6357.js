// Starfield Leveling Curve: draws the two XP charts from the curve-data block and runs the "Jump to level" box.
(function () {
  // the no-JavaScript note under the charts: this script runs, so hide it
  document.querySelectorAll('.nojs').forEach(function (p) { p.hidden = true; });
  var data = JSON.parse(document.getElementById('curve-data').textContent);
  var NS = 'http://www.w3.org/2000/svg';
  var maxLevel = 300;
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function fmt(v) { return Math.round(v).toLocaleString('en-US'); }
  function short(v) {
    if (v >= 1e9) return (v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace(/\.0$/, '') + 'B';
    if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'k';
    return String(v);
  }
  function niceStep(span, count) {
    var raw = span / count, mag = Math.pow(10, Math.floor(Math.log10(raw))), r = raw / mag;
    return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * mag;
  }
  var charts = [
    { id: 'chart-next', van: data.vanNext, mod: data.modNext, obs: data.obs, unit: 'XP to the next level' },
    { id: 'chart-total', van: data.vanTotal, mod: data.modTotal, obs: null, unit: 'total XP on reaching this level' }
  ];
  function draw(c) {
    var box = document.querySelector('#' + c.id + ' .plot');
    box.innerHTML = '';
    var W = box.clientWidth || 600, H = box.clientHeight || 300;
    var m = { l: 56, r: 76, t: 10, b: 30 };
    var iw = Math.max(50, W - m.l - m.r), ih = H - m.t - m.b;
    var last = Math.min(maxLevel, c.van.length);
    var modLast = Math.min(maxLevel, c.mod.length);
    var ymax = 0;
    for (var i = 0; i < last; i++) ymax = Math.max(ymax, c.van[i]);
    for (i = 0; i < modLast; i++) ymax = Math.max(ymax, c.mod[i]);
    var ystep = niceStep(ymax, 5); ymax = Math.ceil(ymax / ystep) * ystep;
    var x = function (lv) { return m.l + (lv - 1) / (last - 1) * iw; };
    var y = function (v) { return m.t + ih - v / ymax * ih; };
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img',
      'aria-label': 'Line chart of ' + c.unit + ' for levels 1 to ' + last + '.' }, box);
    var grid = el('g', { 'class': 'grid' }, svg), axis = el('g', { 'class': 'axis' }, svg);
    for (var v = 0; v <= ymax + 1e-9; v += ystep) {
      el('line', { x1: m.l, x2: m.l + iw, y1: y(v), y2: y(v) }, grid);
      el('text', { x: m.l - 8, y: y(v) + 4, 'text-anchor': 'end' }, axis).textContent = short(v);
    }
    var xstep = niceStep(last, 6);
    for (var lv = xstep; lv <= last; lv += xstep) {
      el('text', { x: x(lv), y: H - 8, 'text-anchor': 'middle' }, axis).textContent = lv.toLocaleString('en-US');
    }
    el('text', { x: x(1), y: H - 8, 'text-anchor': 'start' }, axis).textContent = '1';
    function path(arr, n) {
      var d = '';
      for (var i = 0; i < n; i++) d += (i ? 'L' : 'M') + x(i + 1).toFixed(1) + ' ' + y(arr[i]).toFixed(1);
      return d;
    }
    el('path', { 'class': 'ln mod', d: path(c.mod, modLast) }, svg);
    el('path', { 'class': 'ln van', d: path(c.van, last) }, svg);
    if (c.obs) c.obs.forEach(function (p) {
      if (p[0] <= last) el('circle', { 'class': 'dot', cx: x(p[0]), cy: y(p[1]), r: 4.5 }, svg);
    });
    // direct labels at the line ends
    var ly1 = y(c.van[last - 1]), ly2 = y(c.mod[modLast - 1]);
    if (Math.abs(ly1 - ly2) < 14) { if (ly1 < ly2) ly2 = ly1 + 14; else ly1 = ly2 + 14; }
    el('text', { 'class': 'endlbl', x: x(last) + 6, y: ly1 + 4 }, svg).textContent = 'Vanilla';
    el('text', { 'class': 'endlbl', x: x(modLast) + 6, y: ly2 + 4 }, svg).textContent = 'Flatter';
    // hover layer
    var cross = el('line', { 'class': 'cross', y1: m.t, y2: m.t + ih, visibility: 'hidden' }, svg);
    var hv = el('circle', { 'class': 'hdot van', r: 5, visibility: 'hidden' }, svg);
    var hm = el('circle', { 'class': 'hdot mod', r: 5, visibility: 'hidden' }, svg);
    var tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; box.appendChild(tip);
    var hit = el('rect', { x: m.l, y: m.t, width: iw, height: ih, fill: 'transparent' }, svg);
    var obsMap = {}; if (c.obs) c.obs.forEach(function (p) { obsMap[p[0]] = p[1]; });
    function show(evt) {
      var r = svg.getBoundingClientRect();
      var px = (evt.clientX - r.left) * (W / r.width);
      var lv = Math.max(1, Math.min(last, Math.round(1 + (px - m.l) / iw * (last - 1))));
      var cx = x(lv);
      cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.setAttribute('visibility', 'visible');
      hv.setAttribute('cx', cx); hv.setAttribute('cy', y(c.van[lv - 1])); hv.setAttribute('visibility', 'visible');
      var html = '<b>Level ' + lv.toLocaleString('en-US') + '</b><i class="van"></i>Vanilla: ' + fmt(c.van[lv - 1]) + ' XP';
      if (lv <= c.mod.length) {
        hm.setAttribute('cx', cx); hm.setAttribute('cy', y(c.mod[lv - 1])); hm.setAttribute('visibility', 'visible');
        html += '<br><i class="mod"></i>Flatter curve: ' + fmt(c.mod[lv - 1]) + ' XP';
      } else hm.setAttribute('visibility', 'hidden');
      if (obsMap[lv] !== undefined) html += '<br><i class="obs"></i>Seen in the game: ' + fmt(obsMap[lv]) + ' XP';
      tip.innerHTML = html; tip.hidden = false;
      var tx = cx / W * r.width + 14, tw = tip.offsetWidth;
      if (tx + tw > r.width) tx = cx / W * r.width - tw - 14;
      tip.style.left = Math.max(0, tx) + 'px';   // a CSSOM write, which the page's CSP allows
    }
    function hide() { tip.hidden = true; cross.setAttribute('visibility', 'hidden'); hv.setAttribute('visibility', 'hidden'); hm.setAttribute('visibility', 'hidden'); }
    hit.addEventListener('pointermove', show);
    hit.addEventListener('pointerdown', show);
    hit.addEventListener('pointerleave', hide);
  }
  function drawAll() { charts.forEach(draw); }
  document.querySelectorAll('.controls button').forEach(function (b) {
    b.addEventListener('click', function () {
      maxLevel = +b.getAttribute('data-max');
      document.querySelectorAll('.controls button').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      drawAll();
    });
  });
  // redraw when the chart box changes size: a window resize, Hide menu or Show menu (also a menu already hidden
  // when the page opens, which the menu script applies after these charts are drawn)
  var t, plot = document.querySelector('.plot'), size;
  function boxSize() { return plot.clientWidth + 'x' + plot.clientHeight; }
  new ResizeObserver(function () {
    if (boxSize() === size) return;
    size = boxSize();
    clearTimeout(t); t = setTimeout(drawAll, 120);
  }).observe(plot);
  drawAll();
  size = boxSize();

  // jump to a level in the table
  var input = document.getElementById('jump-level'), msg = document.getElementById('jump-msg');
  function jump() {
    var lv = parseInt(input.value, 10), row = document.getElementById('lv-' + lv);
    if (!row) { msg.textContent = 'Enter a level from 1 to ' + data.vanNext.length.toLocaleString('en-US') + '.'; return; }
    msg.textContent = '';
    var d = row.closest('details'); if (d) d.open = true;
    document.querySelectorAll('tr.hit').forEach(function (r) { r.classList.remove('hit'); });
    row.classList.add('hit');
    row.scrollIntoView({ block: 'center' });
  }
  document.getElementById('jump-go').addEventListener('click', jump);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); jump(); } });
})();
