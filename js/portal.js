/* 포털형 메인 시안 (portal-layout 브랜치): 큰 배너 넘김 + 펜테크 소식 3개 */
(function () {
  var box = document.getElementById('ptlBanner');
  if (box) {
    var slides = [].slice.call(box.querySelectorAll('.ptl-slide')), dots = [].slice.call(box.querySelectorAll('.ptl-dots button'));
    var i = 0, timer = null, hover = false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var go = function (k) {
      i = (k + slides.length) % slides.length;
      slides.forEach(function (s, j) { s.classList.toggle('on', j === i); if ('inert' in s) s.inert = j !== i; });
      dots.forEach(function (d, j) { d.classList.toggle('on', j === i); d.setAttribute('aria-selected', j === i); });
    };
    var play = function () { clearInterval(timer); if (!reduce) timer = setInterval(function () { if (!hover && !document.hidden) go(i + 1); }, 6000); };
    dots.forEach(function (d, j) { d.addEventListener('click', function () { go(j); play(); }); });
    box.addEventListener('mouseenter', function () { hover = true; });
    box.addEventListener('mouseleave', function () { hover = false; });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); play(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); play(); }
    });
    go(0); play();
  }

  var list = document.getElementById('ptlNews');
  if (list && window.NEWS) {
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var kind = function (t) { return /수상|대상/.test(t) ? '수상' : /MOU|협약|업무협약/.test(t) ? '협약' : '언론'; };
    list.innerHTML = NEWS.slice(0, 3).map(function (n) {
      var m = /id=(\d+)/.exec(n[4]), href = m ? 'news-article.html?id=' + m[1] : n[4];
      return '<li><a href="' + href + '"' + (m ? '' : ' target="_blank" rel="noopener"') + '><span class="k">' + kind(n[2]) + '</span><span class="t">' + esc(n[2]) + '</span><span class="d">' + n[0] + '</span></a></li>';
    }).join('');
  }
})();

/* PC(981px 이상): 첫 화면(배너 · 상자 · 숫자 띠)이 어떤 화면 높이에서도 한 화면에 꼭 맞게 통째로 확대 · 축소
   기준은 1440 × 900 에서의 크기. 작은 화면은 줄이고, 큰 화면은 키움 (0.6 ~ 1.5배, 가로가 좁으면 그만큼 덜 키움) */
(function () {
  var sec = document.querySelector('.ptl');
  if (!sec) return;
  var wraps = [].slice.call(sec.querySelectorAll(':scope > .wrap')), PC = window.matchMedia('(min-width: 981px)');
  var raf = 0;
  function fit() {
    wraps.forEach(function (w) { w.style.zoom = ''; });
    if (!PC.matches) return;
    var first = wraps[0].getBoundingClientRect(), last = wraps[wraps.length - 1].getBoundingClientRect();
    var h = last.bottom - first.top;                       // 1배일 때 첫 화면 내용 높이
    var head = document.querySelector('.head'), headH = head ? head.offsetHeight : 68;
    var room = window.innerHeight - headH - 24 - 18;       // 머리글 아래 위 여백 24 · 아래 여백 18
    var s = Math.min(room / h, window.innerWidth / 1180, 1.5);
    s = Math.max(0.6, s);
    if (Math.abs(s - 1) < 0.005) return;
    wraps.forEach(function (w) { w.style.zoom = s.toFixed(4); });
  }
  function soon() { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); }
  fit();
  window.addEventListener('resize', soon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(soon);
  window.addEventListener('load', soon);
})();
