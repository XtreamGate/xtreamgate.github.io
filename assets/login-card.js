// Login card: reads the three fields on this device only. Nothing is stored or sent.
(function () {
  var NAME = { '0': 'zero', 'O': 'capital O', 'o': 'small O', '1': 'one', 'l': 'small L', 'I': 'capital i', 'i': 'small i', '|': 'bar', '5': 'five', 'S': 'capital S', '2': 'two', 'Z': 'capital Z', '8': 'eight', 'B': 'capital B',
    '.': 'dot', ',': 'comma', ':': 'colon', ';': 'semicolon', '-': 'hyphen', '_': 'underscore', '/': 'slash', '\\': 'backslash', '@': 'at', '#': 'hash', '!': 'exclamation', '?': 'question', '&': 'and', '=': 'equals', '+': 'plus', '*': 'star', '%': 'percent', '$': 'dollar', "'": 'apostrophe', '"': 'quote', '`': 'backtick', ' ': 'space' };
  var CURLY = /[\u2018\u2019\u201C\u201D\u2013\u2014]/, OTHER = /[^\x00-\x7F\u2018\u2019\u201C\u201D\u2013\u2014]/;
  function kind(c) { return /\d/.test(c) ? 'n' : c !== c.toLowerCase() ? 'c' : 'l'; }
  function say(c) { return NAME[c] || (kind(c) === 'c' ? 'capital ' + c : c); }
  function parse(server, user, pass) {
    var w = [], raw = { Server: server, Username: user, Password: pass }, o = {}, m;
    Object.keys(raw).forEach(function (k) {
      var v = raw[k].replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').replace(/\u00A0/g, ' '), t = v.trim();
      if (t && t !== raw[k]) w.push(k + ': there was a space or an invisible character. The card leaves it out.');
      o[k] = t;
    });
    if (/[?&]username=/i.test(o.Server)) {
      try {
        m = new URL(/^https?:\/\//i.test(o.Server) ? o.Server : 'http://' + o.Server);
        o.Username = o.Username || m.searchParams.get('username') || ''; o.Password = o.Password || m.searchParams.get('password') || '';
        o.Server = m.protocol + '//' + m.host; w.push('This was an M3U link. It is split into server, username and password.');
      } catch (e) { w.push('Server: this link cannot be read. Copy it again from the email.'); }
    }
    if (o.Server) {
      if (!/^https?:\/\//i.test(o.Server)) w.push(/^ht?t?ps?[:\/]/i.test(o.Server) ? 'Server: it should begin with http, a colon and two slashes.' : 'Server: most players want http:// at the beginning. Check your email.');
      if (/,/.test(o.Server)) w.push('Server: there is a comma. An address uses dots.');
      if (/\s/.test(o.Server)) w.push('Server: there is a space inside the address.');
    }
    ['Username', 'Password'].forEach(function (k) {
      if (/\s/.test(o[k])) w.push(k + ': there is a space in the middle. Check the original.');
      if (CURLY.test(o[k])) w.push(k + ': it contains a curved quote or a long dash, which phones add by themselves. Check the original.');
      if (OTHER.test(o[k])) w.push(k + ': it contains an accent or a letter from another alphabet. Check the original.');
    });
    return { fields: o, warnings: w };
  }
  if (typeof module !== 'undefined') { module.exports = { parse: parse, say: say, kind: kind }; return; }
  var $ = function (i) { return document.getElementById(i); }, ins = ['sv', 'us', 'pw'].map($), card = $('card'), warn = $('warn');
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function draw() {
    var r = parse(ins[0].value, ins[1].value, ins[2].value), any = false;
    card.textContent = ''; warn.textContent = '';
    r.warnings.forEach(function (t) { warn.appendChild(el('li', '', t)); });
    Object.keys(r.fields).forEach(function (k) {
      var v = r.fields[k], d, row; if (!v) return;
      any = true; d = el('div'); d.appendChild(el('h2', '', k)); row = el('div', 'cells'); row.setAttribute('aria-hidden', 'true');
      Array.from(v).forEach(function (c) { var i = el('i', kind(c)); i.appendChild(el('span', '', c === ' ' ? '\u2423' : c)); if (NAME[c]) i.appendChild(el('small', '', NAME[c])); row.appendChild(i); });
      d.appendChild(row); d.appendChild(el('p', 'say', 'Read aloud: ' + Array.from(v).map(say).join(', '))); card.appendChild(d);
    });
    card.hidden = !any; $('print').disabled = !any;
  }
  ins.forEach(function (i) { i.addEventListener('input', draw); });
  $('demo').onclick = function () { ins[0].value = 'http://example.com:8080'; ins[1].value = 'O0demo1l'; ins[2].value = 'kB8-Il5S '; draw(); };
  $('clear').onclick = function () { ins.forEach(function (i) { i.value = ''; }); draw(); ins[0].focus(); };
  $('print').onclick = function () { window.print(); };
})();
