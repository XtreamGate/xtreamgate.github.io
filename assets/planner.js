// Trial planner: works out the plan on this device only.
(function () {
  var H = 3600e3, M = 60e3;
  function plan(start, evening) {
    var s = +start, end = s + 24 * H, e = new Date(s), day = new Date(s), peak, list;
    e.setHours(evening, 0, 0, 0);
    if (+e + 90 * M < s) e.setDate(e.getDate() + 1);
    peak = Math.max(+e, s + 45 * M);
    if (peak > end - 4 * H) peak = end - 4 * H;
    list = [
      [s, 'Set up the screen you will use most', 'Test the TV itself, in its room and on its network, even if a phone is quicker. Type the login from your <a href="/login-card/">login card</a>.'],
      [s + 30 * M, 'Look for your own channels', 'Write down the ones you watch every week and open each of them. Check that the guide shows the right hour.'],
      [peak, 'Watch live, like any other evening', 'Stay on one channel for at least half an hour, then change a few times. This is the test that counts.', 'peak'],
      [peak + 75 * M, 'Open a film or a series', 'Try the language and the subtitles you need, and jump forward once.']
    ];
    day.setHours(10, 0, 0, 0); while (+day <= s + 2 * H) day.setDate(day.getDate() + 1);
    if (+day < end - 2.5 * H && Math.abs(+day - peak) > 3 * H) list.push([+day, 'Try a second device', 'Stop the first screen, then sign in on the other one with the same login. It works on one screen at a time.']);
    list.push([end - 2 * H, 'Ask what is still open', 'A missing channel, a guide that is off, a second screen: ask support on the live chat while you can still test the answer.']);
    list.push([end, 'The trial stops', 'Nothing is charged. If you continue, choose a plan on <a href="https://xtreamgate.com">xtreamgate.com</a>.']);
    return list.sort(function (a, b) { return a[0] - b[0]; });
  }
  function ics(end) {
    var f = function (d) { return new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ''); };
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//XtreamGate//Trial planner//EN', 'BEGIN:VEVENT', 'UID:' + f(end) + '-trial@xtreamgate.github.io', 'DTSTAMP:' + f(Date.now()), 'DTSTART:' + f(end - 2 * H), 'DTEND:' + f(end), 'SUMMARY:XtreamGate trial ends soon', 'DESCRIPTION:Ask support what is still open: https://xtreamgate.com', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:XtreamGate trial ends in two hours', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  }
  if (typeof module !== 'undefined') { module.exports = { plan: plan, ics: ics }; return; }
  var $ = function (i) { return document.getElementById(i); }, st = $('st'), ev = $('ev'), ol = $('plan'), pm = $('pm'), n = new Date();
  function p(x) { return ('0' + x).slice(-2); }
  function hm(d) { d = new Date(d); return p(d.getHours()) + ':' + p(d.getMinutes()); }
  function dn(d) { return new Date(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); }
  st.value = n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate()) + 'T' + hm(n);
  function draw() {
    var s = new Date(st.value); ol.textContent = ''; $('ics').disabled = isNaN(s);
    if (isNaN(s)) { pm.textContent = 'Choose a day and an hour.'; return; }
    pm.textContent = 'Your trial ends on ' + dn(+s + 24 * H) + ' at ' + hm(+s + 24 * H) + '.';
    plan(s, +ev.value).forEach(function (x) {
      var li = document.createElement('li'); if (x[3]) li.className = x[3];
      li.innerHTML = '<time>' + hm(x[0]) + '<small>' + dn(x[0]) + '</small></time><div><h2>' + x[1] + '</h2><p>' + x[2] + '</p></div>'; ol.appendChild(li);
    });
  }
  st.oninput = ev.onchange = draw; draw();
  $('pr').onclick = function () { window.print(); };
  $('ics').onclick = function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics(+new Date(st.value) + 24 * H)], { type: 'text/calendar' })); a.download = 'xtreamgate-trial.ics'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1e4);
  };
})();
