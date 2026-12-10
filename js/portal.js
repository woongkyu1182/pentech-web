/* 포털형 메인 시안 (portal-layout 브랜치): 큰 배너 넘김 + 펜테크 소식 4개 */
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
    list.innerHTML = NEWS.slice(0, 4).map(function (n) {
      var m = /id=(\d+)/.exec(n[4]), href = m ? 'news-article.html?id=' + m[1] : n[4];
      return '<li><a href="' + href + '"' + (m ? '' : ' target="_blank" rel="noopener"') + '><span class="k">' + kind(n[2]) + '</span><span class="t">' + esc(n[2]) + '</span><span class="d">' + n[0] + '</span></a></li>';
    }).join('');
  }
})();
