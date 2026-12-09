/*
 * shell.js — 「지구별 LAB 통합 관리」 설치용 앱 틀
 * · 실제 허브(/meal-tray/hub/)를 창(iframe)에 띄워요. 주소 뒤 #/send 같은 꼬리는 그대로 넘겨요.
 * · 허브 안 「앱으로 설치」 단추를 누르면 허브가 이 틀에 알려 주고(postMessage), 이 틀이 설치 창을 띄워요.
 * · 바깥으로 나가는 요청은 없어요(같은 사이트 안에서만).
 */
(function (g) {
  'use strict';
  var HUB = '/meal-tray/hub/', ORIGIN = g.location.origin, ev = null;
  var f = document.getElementById('hub'), box = document.getElementById('inst'), msg = document.getElementById('instMsg');
  var q = new URLSearchParams(g.location.search), src = HUB + '?shell=1' + (q.get('source') ? '&source=' + encodeURIComponent(q.get('source')) : '') + (g.location.hash || '');
  f.src = src;
  g.addEventListener('hashchange', function () { try { f.contentWindow.location.hash = g.location.hash; } catch (e) {} });

  function show(t) { msg.textContent = t; box.style.display = 'block'; }
  document.getElementById('instClose').addEventListener('click', function () { box.style.display = 'none'; });
  function standalone() { try { return g.matchMedia('(display-mode: standalone)').matches || g.matchMedia('(display-mode: minimal-ui)').matches || g.navigator.standalone === true; } catch (e) { return false; } }
  function tell(st) { try { f.contentWindow.postMessage({ type: 'jm-hub-shell', standalone: standalone(), canPrompt: !!ev, status: st || '' }, ORIGIN); } catch (e) {} }

  g.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ev = e; tell(); });
  g.addEventListener('appinstalled', function () { ev = null; tell('installed'); });
  f.addEventListener('load', function () { tell(); });
  g.addEventListener('message', function (e) {
    if (e.origin !== ORIGIN || e.source !== f.contentWindow || !e.data || e.data.type !== 'jm-hub-install') return;
    if (standalone()) { tell('installed'); return; }
    if (ev) {
      var p = ev; ev = null;
      try { p.prompt(); } catch (x) { show('설치 창을 못 띄웠어요. 주소창 오른쪽의 설치 아이콘(⊕)이나 ⋮ 메뉴 → 「앱 설치」를 눌러 주세요.'); return; }
      Promise.resolve(p.userChoice).then(function (r) { tell(r && r.outcome === 'accepted' ? 'accepted' : 'dismissed'); }, function () { tell(); });
    } else show('주소창 오른쪽의 설치 아이콘(⊕)이나 ⋮ 메뉴 → 「앱 설치」(아이폰은 공유 → 홈 화면에 추가)를 눌러 주세요.');
  });

  if ('serviceWorker' in navigator && g.location.protocol === 'https:') navigator.serviceWorker.register('sw.js?v=20261209-1').catch(function () {});
})(window);
