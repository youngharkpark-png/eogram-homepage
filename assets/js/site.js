/* 이오그램 홈페이지 — 메뉴, 도입 상담 신청 팝업 */
(function () {
  'use strict';

  // ── 설정 ─────────────────────────────────────────────
  // 신청 내용을 받을 메일 주소
  var TO_EMAIL = 'eogram@25gram.com';
  // 메일 전송 주소. 기본값은 FormSubmit(무료, 서버 불필요)입니다.
  // 첫 신청이 들어오면 FormSubmit이 TO_EMAIL로 확인 메일을 한 번 보냅니다. 그 메일의 버튼을 눌러야 이후 신청이 전달됩니다.
  // Formspree 등 다른 서비스를 쓰려면 이 주소만 바꾸면 됩니다. 비워 두면 메일 앱으로 보내기만 동작합니다.
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + TO_EMAIL;
  var INTERESTS = ['AI·온톨로지 컨설팅', '데이터 컨설팅·구축', 'eo-insight (AI BI)', 'eo-SFA (AI 영업관리)', 'OLSODa AI', '해외 ODA'];
  // ────────────────────────────────────────────────────

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var chips = INTERESTS.map(function (l) { return '<label><input type="checkbox" name="interest" value="' + esc(l) + '">' + esc(l) + '</label>'; }).join('');

  var html =
    '<div class="ct-backdrop" id="contact-modal" aria-hidden="true">' +
    '<div class="ct-dialog" role="dialog" aria-modal="true" aria-labelledby="ct-title">' +
    '<div class="ct-head"><div style="flex:1"><p style="margin:0;font-size:13px;font-weight:700;color:#C2185B">CONTACT</p>' +
    '<h2 id="ct-title" style="margin:6px 0 0;font-size:24px;font-weight:900;color:#0B2F5E">도입 상담 신청</h2>' +
    '<p style="margin:8px 0 0;font-size:14px;line-height:1.6;color:#4A5A72">회사 정보를 남겨 주시면 담당자가 확인 후 연락드립니다.</p></div>' +
    '<button type="button" class="ct-close" data-close aria-label="닫기">×</button></div>' +
    '<form class="ct-form" id="ct-form" novalidate>' +
    '<div class="ct-grid">' +
    '<label class="f">회사명 *<input type="text" name="company" autocomplete="organization" placeholder="예: ㈜이오그램" required></label>' +
    '<label class="f">담당자명 *<input type="text" name="name" autocomplete="name" required></label>' +
    '<label class="f">부서 · 직책<input type="text" name="title" autocomplete="organization-title"></label>' +
    '<label class="f">업종<input type="text" name="industry" placeholder="예: 금융, 공공, 제조"></label>' +
    '<label class="f">이메일 *<input type="email" name="email" autocomplete="email" required></label>' +
    '<label class="f">연락처<input type="tel" name="phone" autocomplete="tel"></label>' +
    '</div>' +
    '<fieldset style="border:0;margin:0;padding:0"><legend style="font-size:14px;font-weight:700;margin-bottom:8px">관심 분야</legend><div class="ct-chips">' + chips + '</div></fieldset>' +
    '<label class="f">문의 내용<textarea name="message" rows="4" placeholder="도입 목적, 일정, 데이터 환경 등을 적어 주세요"></textarea></label>' +
    '<input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<label class="ct-agree"><input type="checkbox" name="agree" style="margin-top:4px"><span>(필수) 상담을 위한 개인정보(회사명 · 담당자명 · 이메일 · 연락처) 수집 · 이용에 동의합니다. 보유 기간: 상담 완료 후 1년 · <a href="privacy.html" target="_blank" rel="noopener">개인정보처리방침</a></span></label>' +
    '<p class="ct-error" role="alert" hidden></p>' +
    '<button type="submit" class="ct-submit">신청하기</button>' +
    '<p style="margin:0;font-size:12px;color:#6B7A90;text-align:center">신청 내용은 ' + TO_EMAIL + ' 으로 전달됩니다.</p>' +
    '</form>' +
    '<div class="ct-done" id="ct-done"><div id="ct-msg"></div>' +
    '<a class="ct-btn2" id="ct-mailto" href="#">메일 앱으로 직접 보내기</a>' +
    '<button type="button" class="ct-btn1" data-close>닫기</button></div>' +
    '</div></div>';

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('beforeend', html);
    var modal = document.getElementById('contact-modal');
    var form = document.getElementById('ct-form');
    var done = document.getElementById('ct-done');
    var errEl = form.querySelector('.ct-error');
    var submitBtn = form.querySelector('.ct-submit');
    var lastFocus = null;

    function open(preset) {
      lastFocus = document.activeElement;
      form.style.display = ''; done.style.display = 'none'; errEl.hidden = true;
      if (preset) {
        form.querySelectorAll('input[name=interest]').forEach(function (c) { if (c.value === preset) c.checked = true; });
      }
      modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      setTimeout(function () { form.querySelector('input[name=company]').focus(); }, 30);
    }
    function close() {
      modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-contact]');
      if (t) { e.preventDefault(); open(t.getAttribute('data-interest')); return; }
      if (e.target.closest('[data-close]') || e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
    if (location.hash === '#contact-form') open();

    function collect() {
      var fd = new FormData(form), d = {};
      ['company', 'name', 'title', 'industry', 'email', 'phone', 'message', '_honey'].forEach(function (k) { d[k] = String(fd.get(k) || '').trim(); });
      d.interests = fd.getAll('interest').join(', ');
      d.agree = form.agree.checked;
      return d;
    }
    function mailtoOf(d) {
      var body = ['회사명: ' + d.company, '담당자: ' + d.name, '부서·직책: ' + d.title, '업종: ' + d.industry, '이메일: ' + d.email, '연락처: ' + d.phone, '관심 분야: ' + d.interests, '', '문의 내용:', d.message].join('\n');
      return 'mailto:' + TO_EMAIL + '?subject=' + encodeURIComponent('[도입 상담 신청] ' + d.company) + '&body=' + encodeURIComponent(body);
    }
    function showDone(ok, d) {
      document.getElementById('ct-mailto').href = mailtoOf(d);
      document.getElementById('ct-msg').innerHTML = ok
        ? '<div class="ct-ok"><b>신청이 접수되었습니다.</b><br>' + esc(d.company) + ' ' + esc(d.name) + ' 님, 영업일 기준 1~2일 안에 ' + esc(d.email) + ' 로 연락드리겠습니다.</div>'
        : '<div class="ct-warn"><b>온라인 전송이 되지 않았습니다.</b><br>아래 버튼으로 메일 앱에서 보내 주시거나, ' + TO_EMAIL + ' 또는 +82-10-2653-0539 로 연락 주세요.</div>';
      form.style.display = 'none'; done.style.display = 'flex';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = collect(), miss = [];
      if (!d.company) miss.push('회사명');
      if (!d.name) miss.push('담당자명');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) miss.push('올바른 이메일');
      if (!d.agree) miss.push('개인정보 수집 동의');
      if (miss.length) { errEl.textContent = miss.join(', ') + ' 을(를) 확인해 주세요.'; errEl.hidden = false; return; }
      errEl.hidden = true;
      if (d._honey) { showDone(true, d); return; }
      if (!FORM_ENDPOINT) { showDone(false, d); return; }
      submitBtn.disabled = true; submitBtn.textContent = '보내는 중…';
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: '[도입 상담 신청] ' + d.company + ' / ' + d.name,
          _template: 'table', _captcha: 'false', _replyto: d.email,
          '회사명': d.company, '담당자명': d.name, '부서·직책': d.title, '업종': d.industry,
          '이메일': d.email, '연락처': d.phone, '관심 분야': d.interests, '문의 내용': d.message,
          '보낸 페이지': location.href
        })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && String(j.success) !== 'false'; }); })
        .then(function (ok) { showDone(ok, d); if (ok) form.reset(); })
        .catch(function () { showDone(false, d); })
        .then(function () { submitBtn.disabled = false; submitBtn.textContent = '신청하기'; });
    });

    // 모바일 메뉴
    var header = document.querySelector('header');
    var tog = document.querySelector('.nav-toggle');
    if (header && tog) {
      tog.addEventListener('click', function () {
        var o = header.classList.toggle('nav-open');
        tog.setAttribute('aria-expanded', o ? 'true' : 'false');
        tog.textContent = o ? '×' : '☰';
      });
      header.querySelectorAll('.site-nav a').forEach(function (a) {
        a.addEventListener('click', function () { header.classList.remove('nav-open'); tog.setAttribute('aria-expanded', 'false'); tog.textContent = '☰'; });
      });
    }
  });
})();
