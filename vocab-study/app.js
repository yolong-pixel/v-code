'use strict';
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ALL = Object.keys(WORDS);
const en = id => esc(WORDS[id].en);
const mine = id => WORDS[id].subj === store.subj;   // 지금 고른 과목의 단어인지
const typed = id => !WORDS[id].affix && !WORDS[id].phrase;          // 철자 쓰기에 나올 수 있는 단어
const PROB = Object.fromEntries(PROBLEMS.map(p => [p.id, p]));
const MODES = {
  ear: ['듣고 뜻 고르기', '소리만 듣고 뜻을 찾아요'],
  spell: ['듣고 영어 쓰기', '소리와 뜻으로 철자를 써요'],
  read: ['영어 보고 뜻 고르기', '단어를 읽고 뜻을 찾아요'],
  rev: ['뜻 보고 영어 고르기', '뜻에 맞는 단어를 찾아요'],
  easy: ['쉬운 영어 보고 단어 고르기', '영어 설명에 맞는 단어를 찾아요'],
  sent: ['새 문장 완성', '빈칸에 들어갈 단어를 골라요'],
  paper: ['인쇄물 문제', '동의어 6개, 문장 완성 3개'],
};
const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';

/* ---------- 저장: 이 기기의 브라우저에만 남는다 ---------- */
const KEY = 'isee-vocab-v1';
let store = { w: {}, subj: 'test', set: 'c1', auto: true, loop: true, hide: false, speed: 'slow', resume: null };
try { store = { ...store, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
// 천천히 듣기와 자동 넘김을 함께 쓰도록 바꾼 판: 예전에 꺼 둔 자동 넘김을 한 번만 다시 켠다. 그 뒤로는 고른 대로 유지된다.
if (!store.both) { store.both = true; store.auto = true; }
// 수학 1~4쪽을 먼저 외우도록, 이미 쓰던 기기에서도 수학의 첫 묶음을 한 번만 새 묶음으로 바꾼다.
if (!store.first) { store.first = true; if (store.subj === 'math') store.set = 'p1'; }
// 새 숙제나 시험이 나온 날, 이미 쓰던 기기에서도 처음 한 번은 그 화면으로 연다.
if (store.hw !== '1/3') { store.hw = '1/3'; store.subj = 'test'; store.set = 'c1'; }
// 모든 듣기에 자동 넘김이 들어간 판: 꺼 둔 기기에서도 한 번만 다시 켠다.
if (!store.flow) { store.flow = true; store.auto = true; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
const rec = id => store.w[id] || { s: 0, x: false };   // s: 연속 정답 수, x: 틀린 채로 남아 있음
const done = id => rec(id).s >= 2;
const mark = (id, ok) => { store.w[id] = ok ? { s: rec(id).s + 1, x: false } : { s: 0, x: true }; save(); };
const wrongWords = () => ALL.filter(id => mine(id) && rec(id).x);
const isProb = m => m === 'paper' || m === 'sent';
const title = m => m === 'paper' && store.subj === 'test' ? '실전 동의어' : MODES[m][0];
const probs = m => PROBLEMS.filter(p => !!p.test === (store.subj === 'test') && !!p.sent === (m === 'sent')).map(p => p.id);
const wrongProbs = m => probs(m).filter(id => rec(id).x);
// 문장의 빈칸. word가 있으면 그 단어로 채워 보여 준다.
const blank = (text, word) => { const [, l, dot, t] = text.match(/^(.*)___([,.;:]?)(.*)$/).map(esc); return `${l}<span class="nb">${word ? `<mark>${word}</mark>` : '<span class="gap" role="img" aria-label="빈칸"></span>'}${dot}</span>${t}`; };
const fill = (p, w) => p.text.replace('___', w);
const FIRST = [...new Set(SETS.filter(s => s.first).flatMap(s => s.ids))];   // 수학에서 먼저 외울 1~4쪽
const setIds = id => id === 'all' ? ALL.filter(mine) : id === 'first' ? FIRST : SETS.find(s => s.id === id).ids;

/* ---------- 소리 ---------- */
// 지금 고른 과목의 소리부터 받고, 나머지는 이어서 받는다. 파일끼리는 서로 기대지 않는다.
const FILES = { test: 'audio-test.json', sent: 'audio-sent.json', main: 'audio.json' };
const clips = {}, failed = {}, jobs = {};
const need = k => jobs[k] ||= fetch(FILES[k]).then(r => { if (!r.ok) throw r.status; return r.json(); }).then(j => { clips[k] = j; }).catch(() => { failed[k] = true; });
const pack = lang => lang === 'st' ? 'sent' : store.subj === 'test' ? 'test' : 'main';   // st: 완성된 문장 전체
need(pack()).then(async () => { for (const k in FILES) await need(k); });
const player = new Audio();
let turn = 0, unlocked = false, pending = null;
// iPhone은 손으로 누른 순간에 한 번 재생해야 그다음 자동 재생을 허락한다.
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
addEventListener('click', () => { if (!unlocked) { unlocked = true; if (player.paused) { player.src = SILENT; player.play().catch(() => {}); } } }, true);
// 속도: 영어는 고른 속도로, 뜻은 알아듣기 쉽게 조금만 느리게. 단어 사이 쉬는 시간도 함께 늘어난다.
const SPEEDS = { normal: ['보통', 1], slow: ['천천히', .75], slower: ['아주 천천히', .55] };
const rate = () => (SPEEDS[store.speed] || SPEEDS.slow)[1];
const urls = {};
const clipUrl = (lang, key) => {
  const b = (clips[pack(lang)] || {})[lang]?.[key];
  if (!b) return null;
  return urls[pack(lang) + lang + key] ||= URL.createObjectURL(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: 'audio/mpeg' }));
};
const stop = () => { turn++; player.pause(); pending?.(); pending = null; try { speechSynthesis.cancel(); } catch {} };
const wait = ms => new Promise(r => setTimeout(r, ms));
function playOne(lang, key, my) {
  const speed = lang !== 'ko' ? rate() : Math.max(rate(), .85);
  return new Promise(res => {
    const url = clipUrl(lang, key);
    const t = setTimeout(res, lang === 'st' ? 30000 : 15000), end = () => { clearTimeout(t); res(); };
    pending = end;
    if (url) {
      player.onended = player.onerror = end;
      player.src = url; player.defaultPlaybackRate = player.playbackRate = speed; player.preservesPitch = true;
      player.onplaying = () => { if (player.playbackRate !== speed) player.playbackRate = speed; };   // 새 소리마다 속도가 풀리는 브라우저 대비
      player.play().catch(e => { if (my === turn && e.name === 'NotAllowedError') $('#live').textContent = '스피커 버튼을 누르면 소리가 나요.'; end(); });
    } else if (failed[pack(lang)] && 'speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(key.replace(/~/g, ''));
      u.lang = lang !== 'ko' ? 'en-US' : 'ko-KR'; u.rate = speed; u.onend = u.onerror = end;
      speechSynthesis.speak(u);
    } else end();
  });
}
// list: [['en','calm'],['ko','차분한']] 순서대로 재생. 끝까지 재생되면 true.
async function say(list) {
  stop(); const my = turn;
  for (const [lang, key] of list) {
    await need(pack(lang));
    if (my !== turn) return false;
    await playOne(lang, key, my);
    if (my !== turn) return false;
    await wait(350 / rate());
  }
  return my === turn;
}
// 접두사·어근은 예시 단어까지, 접미사는 혼자 읽으면 어색하므로 예시 단어로만 들려준다.
const enOf = id => { const w = WORDS[id]; return [...(id.startsWith('-') ? [] : [id]), ...w.ex].map(k => ['en', WORDS[k].en]); };
const sayWord = (id, both) => say([...enOf(id), ...(both ? [['ko', WORDS[id].ko]] : [])]);

// 듣는 동안 화면이 꺼지면 자동 넘김도 멈추므로, 되는 기기에서는 화면을 켜 둔다.
let lock = null, asking = false;
const awake = async on => {
  try {
    if (!on) { lock?.release(); lock = null; return; }
    if (asking || lock && !lock.released || !navigator.wakeLock) return;
    asking = true; lock = await navigator.wakeLock.request('screen');
  } catch {} finally { if (on) asking = false; }
};

/* ---------- 화면 상태 (모두 JSON으로 저장 가능) ---------- */
let S = { view: 'home' };
let timer = 0;
const go = next => { clearTimeout(timer); stop(); S = next; if (S.view === 'learn' || S.view === 'quiz') store.resume = S; else if (S.view === 'result') store.resume = null; save(); render(); scrollTo(0, 0); };
const keep = () => { store.resume = S; save(); };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// 묶음을 다 들었을 때: true 처음부터 반복, 'next' 다음 묶음, false 멈춤
const ENDS = [[true, '처음부터 반복'], ['next', '다음 묶음으로'], [false, '멈추기']];
const endName = () => ENDS.find(e => e[0] === store.loop)[1];
const endBtn = () => `<button data-do="loop">다 들으면: ${endName()}</button>`;
const nextSet = () => {
  const of = WORDS[setIds(store.set)[0]].subj, list = SETS.filter(s => WORDS[s.ids[0]].subj === of).map(s => s.id);
  return list[(list.indexOf(store.set) + 1) % list.length];
};
const learn = (ids, mode) => go({ view: 'learn', ids, i: 0, mode: mode || null, shown: !store.hide });
function test(mode, ids, round = 1) {
  if (mode === 'spell') ids = ids.filter(typed);
  if (!ids.length) return;
  S = { view: 'quiz', mode, ids: shuffle(ids), i: 0, wrong: [], round };
  ask(); go(S);
}
function ask() {
  const id = S.ids[S.i];
  let opts = [];
  if (isProb(S.mode)) opts = shuffle([PROB[id].a, ...PROB[id].x]);
  else if (S.mode !== 'spell') opts = shuffle([id, ...distract(id)]);
  S.q = { id, opts, pick: null, typed: '', ok: null };
}
// 오답 3개: 같은 묶음에서 먼저 고르고, 뜻이 같거나 비슷한 단어는 제외한다.
function distract(id) {
  const w = WORDS[id], out = [];
  const near = [...(w.pair ? [w.pair] : []), ...shuffle(setIds(w.set))], far = typed(id) ? shuffle(ALL.filter(x => typed(x) && WORDS[x].subj === w.subj && WORDS[x].pair === '')) : [];
  const parts = k => WORDS[k].ko.split(', ');
  const clash = (a, b) => WORDS[a].en === WORDS[b].en || WORDS[a].group.split(' ').some(g => g && WORDS[b].group.split(' ').includes(g)) || parts(a).some(p => parts(b).includes(p));
  for (const c of [...near, ...far]) if (out.length < 3 && !clash(c, id) && !out.some(o => clash(o, c))) out.push(c);
  return out;
}
const answer = () => isProb(S.mode) ? PROB[S.q.id].a : S.q.id;
const norm = s => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z]+/g, ' ').trim();
function grade(ok) {
  if (S.q.ok !== null) return;
  S.q.ok = ok; mark(S.q.id, ok);
  if (!ok) S.wrong.push(S.q.id);
  keep(); render();
  $('#live').textContent = ok ? '맞았어요' : `틀렸어요. 정답은 ${WORDS[answer()].en}, ${WORDS[answer()].ko}`;
  tell();
}
// 채점한 답을 들려주고, 맞은 문제면 자동으로 넘어간다. 다시 듣거나 속도를 바꿔도 이어진다.
function tell() {
  const my = S.q;
  clearTimeout(timer);
  const a = answer();
  (S.mode === 'sent' ? say([['en', WORDS[a].en], ['ko', WORDS[a].ko], ['st', fill(PROB[my.id], WORDS[a].en)]]) : sayWord(a, true)).then(fin => { if (fin && my.ok && store.auto && S.q === my && S.view === 'quiz') timer = setTimeout(nextQ, 300 / rate()); });
}
function nextQ() {
  clearTimeout(timer);
  if (S.i + 1 < S.ids.length) { S.i++; ask(); go(S); }
  else go({ view: 'result', mode: S.mode, total: S.ids.length, wrong: S.wrong, round: S.round });
  sound();
}
// 문제를 틀렸으면 그 문제에 나온 단어를 공부한다.
const studyIds = (mode, wrong) => isProb(mode) ? [...new Set(wrong.flatMap(id => [...PROB[id].cue, PROB[id].a, ...PROB[id].x]))] : wrong;

/* ---------- 시험 문제 37개: 답을 모두 고른 뒤 한꺼번에 채점한다 ---------- */
const MINUTES = SHEET.length * 30 / 60;   // 실제 시험이 40문제 20분이므로 한 문제에 30초
const sheet = () => store.sheet ||= { a: {}, ok: {}, end: 0, first: null, show: false };
const clock = () => { const s = Math.round((sheet().end - Date.now()) / 1000); return s <= 0 ? '시간이 끝났어요' : `남은 시간 ${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
setInterval(() => { const c = $('#clock'); if (c && sheet().end) c.textContent = clock(); }, 1000);
const talk = id => store.talk?.[id] || '';
// 시험까지 남은 날. 지난 일정은 사라진다.
const EVENTS = [['MAP·인터뷰', 2027, 1, 12], ['ISEE', 2027, 1, 24]];
const dday = () => { const d = new Date(), t = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); return EVENTS.map(([n, y, m, a]) => [n, m, a, (Date.UTC(y, m - 1, a) - t) / 864e5]).filter(e => e[3] >= 0).map(([n, m, a, k]) => `<span><b>${n}</b> ${m}월 ${a}일, ${k ? `${k}일 남음` : '오늘'}</span>`).join(''); };
const sheetWrong = () => SHEET.filter(q => sheet().ok[q.id] === false);

/* ---------- 그리기 ---------- */
const row = id => { const w = WORDS[id]; return `<li><button class="spk" data-do="say" data-id="${id}" aria-label="${en(id)} 발음과 뜻 듣기">${SPK}</button><span class="t"><span class="en ${done(id) ? 'ok' : rec(id).x ? 'no' : ''}">${en(id)}</span><small>${w.ko}${w.ex.length ? ` (예: <span class="en">${w.ex.join(', ')}</span>)` : ''}${w.easy ? `<br><span class="en">${esc(w.easy)}</span>` : ''}${w.note ? `<br>${esc(w.note)}` : ''}</small></span></li>`; };
const count = ids => ids.filter(done).length;
const bar = (a, b) => `<div class="bar"><i style="width:${b ? a / b * 100 : 0}%"></i></div>`;

const sets = list => `<div class="sets">${list.map(s => `<button data-do="set" data-id="${s.id}" aria-pressed="${s.id === store.set}">${s.name}<small>${s.from}<br>${count(s.ids)} / ${s.ids.length} 외움</small></button>`).join('')}</div>`;

const V = {
  home() {
    const subj = store.subj, math = subj === 'math', hw = subj === 'hw', exam = subj === 'test', all = math ? FIRST : ALL.filter(mine);
    const ids = setIds(store.set), nospell = !ids.some(typed), name = store.set === 'all' ? (hw ? '숙제 전체' : exam ? '숙제 단어 전체' : '전체 범위') : store.set === 'first' ? '1~4쪽 전체' : SETS.find(s => s.id === store.set).name;
    const w = wrongWords(), wp = subj === 'en' || exam ? wrongProbs('paper') : [], ws = exam ? wrongProbs('sent') : [], nx = ids.find(id => !done(id)) || ids[0], r = store.resume;
    return `<header class="band blue"><div class="in"><h1>ISEE 단어 암기장</h1>
<p>${exam ? '1월 3일까지 숙제, 시험 문제와 단어' : hw ? '12월 23일 중점 숙제, 인쇄물 3장' : math ? '먼저 외울 것, 수학 용어장 1~4쪽' : '12월 22일 표시까지, 영어 단어장 1~5쪽'}</p>
<div class="dday">${dday()}</div><div class="subj">${[['test', '1/3 숙제'], ['hw', '12/23 숙제'], ['en', '영어'], ['math', '수학 용어']].map(([k, n]) => `<button data-do="subj" data-id="${k}" aria-pressed="${k === subj}">${n}</button>`).join('')}</div>
<div class="next"><span class="en">${en(nx)}</span><button class="yel" data-do="say" data-id="${nx}">${store.auto ? '차례대로 듣기' : '발음과 뜻 듣기'}</button></div>${speed()}${store.auto ? `<div class="speed">${endBtn()}</div>` : ''}
<p>외운 ${exam ? '숙제 단어' : hw ? '숙제 단어' : math ? '1~4쪽 용어' : '영어 단어'} ${count(all)} / ${all.length}. 테스트에서 두 번 연속 맞히면 외운 단어가 돼요.</p>${bar(count(all), all.length)}</div></header>
<section class="band"><div class="in">
${r ? `<p style="margin-bottom:22px"><button class="yel" data-do="resume">하던 것 이어서 하기 (${r.view === 'learn' ? '외우기' : title(r.mode)} ${r.i + 1}/${r.ids.length})</button></p>` : ''}
${math ? `<h2>먼저 외울 것 (1~4쪽)</h2>${sets([...SETS.filter(s => s.first), { id: 'first', name: '1~4쪽 전체', from: '단어장 1~4쪽', ids: FIRST }])}<h2 class="later">그다음 (5~9쪽)</h2>${sets([...SETS.filter(s => s.math && !s.first), { id: 'all', name: '전체 범위', from: '단어장 1~9쪽', ids: setIds('all') }])}`
  : exam ? `<h2>시험 문제 풀기</h2><div class="acts" style="margin-bottom:34px"><button class="yel" data-do="sheet">시험 문제 ${SHEET.length}개 풀기<small>${sheet().first !== null ? `첫 점수 ${sheet().first} / ${SHEET.length}, 결과 보기` : Object.keys(sheet().a).length ? `${Object.keys(sheet().a).length}개 풀었어요. 이어서 풀기` : '종이 시험지 없이 여기서 보고 바로 풀어요'}</small></button></div><h2>1월 3일까지 이렇게 해요</h2><ol class="plan"><li>문장 완성 단어를 한 묶음씩 듣고 외운 뒤 "영어 보고 뜻 고르기"를 해요.</li><li>동의어 단어를 다시 듣고 "실전 동의어 20문제"로 확인해요.</li><li>맨 위의 "시험 문제 풀기"를 혼자 끝까지 풀고 채점해요.</li><li>틀린 단어를 외우고 "새 문장 완성"으로 한 번 더 연습해요.</li></ol>
<h2>새 단어: 문장 완성</h2>${sets(SETS.filter(s => s.part2))}<h2 class="later">달달달 외우기: 동의어</h2>${sets([...SETS.filter(s => s.test && !s.part2), { id: 'all', name: '숙제 단어 전체', from: '동의어와 문장 완성', ids: all }])}
<h2 class="later">인터뷰 준비</h2><div class="acts"><button data-do="talk">인터뷰 답변 5개 외우기<small>질문 듣고, 내 답을 적고, 가리고 말하기</small></button></div>`
  : `<h2>${hw ? '12월 23일 숙제' : '어디를 공부할까요?'}</h2>${sets([...SETS.filter(s => WORDS[s.ids[0]].subj === subj), { id: 'all', name: hw ? '숙제 전체' : '전체 범위', from: hw ? '단어 34개, 비교 10개' : '교재 p.12~14', ids: all }])}`}
<div class="sec"><h2>1. 듣고 외우기</h2><div class="acts"><button class="go" data-do="learn">${name} ${ids.length}개 듣고 외우기<small>영어 두 번, 뜻 한 번. 속도 ${SPEEDS[store.speed]?.[0] || '천천히'}, ${store.auto ? '자동으로 넘어가요' : '직접 넘겨요'}</small></button></div></div>
<div class="sec"><h2>2. 테스트하기</h2><div class="acts">${['ear', 'spell', 'read', 'rev', ...(exam ? ['easy'] : [])].map(m => `<button data-do="test" data-id="${m}" ${m === 'spell' && nospell ? 'disabled' : ''}>${MODES[m][0]}<small>${m === 'spell' && nospell ? '이 묶음은 쓰기에서 빠져요' : MODES[m][1]}</small></button>`).join('')}${exam ? '<button class="yel" data-do="paper">실전 동의어 20문제<small>시험처럼 네 단어 중에서 같은 뜻을 골라요</small></button><button class="yel" data-do="sent">새 문장 완성 34문제<small>숙제 단어로 새로 만든 문장이에요</small></button>' : subj !== 'en' ? '' : `<button data-do="paper">${MODES.paper[0]} 9개<small>${MODES.paper[1]}</small></button>`}</div></div>
<div class="sec"><h2>3. 틀린 것 다시 하기</h2>${w.length || wp.length || ws.length ? `<div class="acts">${w.length ? `<button class="yel" data-do="wlearn">틀린 단어 ${w.length}개 듣고 외우기<small>외운 뒤 바로 다시 테스트해요</small></button><button data-do="wtest">틀린 단어 ${w.length}개만 테스트<small>맞히면 이 목록에서 빠져요</small></button>` : ''}${wp.length ? `<button data-do="wpaper">틀린 ${exam ? '동의어' : '인쇄물'} 문제 ${wp.length}개<small>맞히면 이 목록에서 빠져요</small></button>` : ''}${ws.length ? `<button data-do="wsent">틀린 문장 문제 ${ws.length}개<small>맞히면 이 목록에서 빠져요</small></button>` : ''}</div>` : '<p class="soft">아직 틀린 것이 없어요. 테스트에서 틀리면 여기에 모여요.</p>'}</div>
<div class="sec"><h2>${name} 단어 ${ids.length}개</h2><p class="soft" style="margin-bottom:8px">노란 줄은 외운 단어, 빨간 글자는 틀린 단어예요.${store.auto ? ' 스피커를 누르면 그 단어부터 차례대로 들려줘요.' : ''}</p><ul class="words">${ids.map(row).join('')}</ul></div>
<div class="sec row"><button data-do="reset">${S.sure ? '정말 지울까요? 한 번 더 누르기' : '기록 모두 지우기'}</button><span class="soft">기록은 이 기기에만 저장돼요. 음성은 컴퓨터가 만든 소리예요.</span></div></div></section>`;
  },
  learn() {
    const id = S.ids[S.i], w = WORDS[id], last = S.i + 1 === S.ids.length;
    return `${head(`외우기 ${S.i + 1} / ${S.ids.length}${S.lap > 1 ? ` (${S.lap}번째)` : ''}`)}<section class="band"><div class="in stage">
<p class="big en${w.phrase ? ' long' : ''}">${en(id)}</p><p class="mean">${S.shown ? w.ko : '<button data-do="show">뜻 보기</button>'}</p>${S.shown && w.easy ? `<p class="easy"><button data-do="easy"><span class="en">${esc(w.easy)}</span> 듣기</button></p>` : ''}${S.shown && w.note ? `<p class="soft">${esc(w.note)}</p>` : ''}
${w.ex.length ? `<div class="row ctr">${w.ex.map(e => `<button data-do="say" data-id="${e}"><span class="en">${e}</span>${S.shown ? ' ' + WORDS[e].ko : ''}</button>`).join('')}</div>` : ''}
<div class="row ctr"><button data-do="prev" ${S.i ? '' : 'disabled'}>이전</button><button class="yel" data-do="replay">다시 듣기</button><button class="go" data-do="next">${last ? '다 외웠어요, 테스트' : '다음'}</button></div>
<div class="row ctr">${last ? '<button data-do="restart">처음부터 다시</button>' : '<button data-do="totest">테스트로 가기</button>'}${endBtn()}<button data-do="hide" aria-pressed="${store.hide}">뜻 가리기 ${store.hide ? '켜짐' : '꺼짐'}</button></div>${speed()}</div></section>`;
  },
  quiz() {
    const q = S.q, a = answer(), over = q.ok !== null, w = WORDS[a];
    const ear = `<button class="ear" data-do="hear" aria-label="다시 듣기" style="margin:auto">${SPK}</button>`;
    // 설명에 영어 단어가 들어 있으면 답이 보이므로 숨긴다.
    const hint = w.note && !/[a-z]{3}/i.test(w.note) ? `<p class="soft">${esc(w.note)}</p>` : '';
    let ask;
    if (S.mode === 'ear') ask = ear + (w.affix || over ? `<p class="big en" style="margin-top:14px">${en(a)}</p>` : '<p class="soft" style="margin-top:14px">무슨 뜻일까요?</p>');
    else if (S.mode === 'spell') ask = ear + `<p class="mean">${w.ko}</p>${hint}`;
    else if (S.mode === 'read') ask = `<p class="big en${w.phrase ? ' long' : ''}">${en(a)}</p>`;
    else if (S.mode === 'rev') ask = `<p class="big" style="font-weight:800">${w.ko}</p>${hint}`;
    else if (S.mode === 'easy') ask = `<p class="soft">이 설명에 맞는 단어는?</p><p class="big en long">${esc(w.easy)}</p>${over ? `<p>${w.ko}</p>` : ''}`;
    else if (S.mode === 'sent') ask = `<p class="soft">빈칸에 들어갈 단어는?</p><p class="sent en">${blank(PROB[q.id].text, over && en(a))}</p>${over || q.ko ? `<p class="soft ko">${esc(PROB[q.id].ko)}</p>` : '<p class="ko"><button data-do="ko">해석 보기</button></p>'}`;
    else ask = `<p class="soft">${PROB[q.id].kind === '동의어' ? '뜻이 가장 비슷한 단어는?' : '이 핵심어가 나온 문장의 빈칸에 들어갈 단어는?'}</p><p class="big en">${PROB[q.id].cue.map(en).join(', ')}</p>${over ? `<p>${PROB[q.id].cue.map(c => WORDS[c].ko).join(', ')}</p>` : ''}`;
    const body = S.mode === 'spell'
      ? `<form class="spell" id="spell"><input id="typed" class="en" aria-label="영어로 쓰기" placeholder="영어로 쓰기" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(q.typed)}" ${over ? 'disabled' : ''}><button class="go" ${over ? 'disabled' : ''}>확인</button></form>${over ? '' : '<p style="margin-top:12px"><button data-do="giveup">모르겠어요</button></p>'}`
      : `<div class="opts">${q.opts.map(o => `<button data-do="pick" data-id="${esc(o)}" ${over ? 'disabled' : ''} class="${over ? (o === a ? 'yes' : o === q.pick ? 'wrong' : '') : ''}">${S.mode === 'rev' || S.mode === 'easy' || isProb(S.mode) ? `<span class="en">${en(o)}</span>${over ? ' ' + WORDS[o].ko : ''}` : WORDS[o].ko}</button>`).join('')}</div>`;
    return `${head(`${title(S.mode)} ${S.i + 1} / ${S.ids.length}`)}<section class="band"><div class="in stage">${ask}${body}
<div class="fb">${over ? `<p><b class="${q.ok ? 'r' : 'w'}">${q.ok ? '맞았어요' : '틀렸어요'}</b></p>${q.ok ? '' : `<p>정답: <b class="en">${en(a)}</b> ${w.ko}</p>`}${S.mode === 'sent' ? `<p class="soft why">${esc(PROB[q.id].why)}</p>` : ''}<div class="row ctr"><button data-do="hearboth">다시 듣기</button><button class="go" id="nextq" data-do="nextq">다음</button></div>` : ''}</div>${speed()}</div></section>`;
  },
  result() {
    const n = S.wrong.length, ok = S.total - n;
    return `${head(`${title(S.mode)} 결과`)}<section class="band"><div class="in"><p class="score">${ok}<span style="font-size:.4em"> / ${S.total}</span></p>
<h2 style="margin-top:14px">${n ? `${n}개를 틀렸어요. 외우고 다시 해 봐요.` : S.round > 1 ? `${S.round}번째에 모두 맞혔어요!` : '모두 맞혔어요!'}</h2>
<div class="acts">${n ? `<button class="yel" data-do="again-learn">틀린 것 듣고 외우기<small>끝나면 틀린 것만 다시 테스트해요</small></button><button data-do="again-test">바로 다시 테스트<small>틀린 ${n}개만 나와요</small></button>` : ''}<button class="${n ? '' : 'go'}" data-do="home">처음으로</button></div>
${n ? `<div class="sec"><h2>틀린 ${isProb(S.mode) ? '문제' : '단어'}</h2>${S.mode === 'sent' ? `<ul class="words">${S.wrong.map(id => `<li><span class="t"><span class="en">${esc(fill(PROB[id], WORDS[PROB[id].a].en))}</span><small>${en(PROB[id].a)} ${WORDS[PROB[id].a].ko}<br>${esc(PROB[id].why)}</small></span></li>`).join('')}</ul>` : S.mode === 'paper' ? `<ul class="words">${S.wrong.map(id => `<li><span class="t"><span class="en">${PROB[id].cue.map(en).join(', ')} → ${en(PROB[id].a)}</span><small>${PROB[id].cue.map(c => WORDS[c].ko).join(', ')} → ${WORDS[PROB[id].a].ko}</small></span></li>`).join('')}</ul>` : `<ul class="words">${S.wrong.map(row).join('')}</ul>`}</div>` : ''}</div></section>`;
  },
  talk() {
    const voice = 'speechSynthesis' in window;
    return `${head('인터뷰 답변 외우기')}<section class="band"><div class="in"><p>학원에서 고쳐 준 답을 적어 두고 외워요. 답 하나는 3~5문장이면 충분해요. 적은 답은 이 기기에만 저장돼요. 이름이나 학교 이름은 적지 않아도 돼요.</p>${TALKS.map((t, i) => { const hid = S.hid?.[t.id]; return `<div class="sec talk"><h2>${i + 1}. ${t.name}</h2><div class="row"><button class="spk" data-do="tq" data-id="${t.id}" aria-label="${t.name} 질문 듣기">${SPK}</button><p class="t"><span class="en">${esc(t.q)}</span><br><span class="soft">${t.ko}</span></p></div>
${hid ? '<p class="hid">답을 가렸어요. 질문을 듣고 소리 내어 말해 보세요.</p>' : `<textarea class="en" data-talk="${t.id}" rows="5" aria-label="${t.name} 내 답" placeholder="고친 답을 영어로 적어요">${esc(talk(t.id))}</textarea>`}
<div class="row"><button class="yel" data-do="tk" data-id="${t.id}" aria-pressed="${!!hid}">${hid ? '내 답 보기' : '가리고 말하기'}</button>${voice ? `<button data-do="ta" data-id="${t.id}" ${talk(t.id) ? '' : 'disabled'}>내 답 듣기</button>` : ''}</div></div>`; }).join('')}
<div style="margin-top:26px">${speed()}</div></div></section>`;
  },
  sheet() {
    const t = sheet(), L = 'ABCD', graded = t.first !== null, bad = sheetWrong(), good = SHEET.filter(q => t.ok[q.id]).length, left = SHEET.filter(q => !t.a[q.id]).length;
    const item = q => {
      const ok = t.ok[q.id], lock = ok || t.show, mine = o => t.a[q.id] === o;
      return `<p class="soft"><b>${q.part === 1 ? '동의어' : '문장 완성'} Q${q.n}</b>${ok ? ' <b class="r">맞았어요</b>' : ok === false ? ' <b class="w">틀렸어요</b>' : ''}</p>
<p class="ask en">${q.part === 1 ? `Which word is closest in meaning to <b>${en(q.cue[0]).toUpperCase()}</b>?` : blank(q.text, t.show && en(q.a))}</p>${graded ? '' : `<p class="soft">${q.part === 1 ? '뜻이 가장 비슷한 단어를 골라요.' : '빈칸에 들어갈 단어를 골라요.'}</p>`}
<div class="pick4" role="group" aria-label="보기">${q.opts.map((o, i) => `<button data-do="sans" data-id="${q.id}|${o}" aria-pressed="${mine(o)}" ${lock ? 'disabled' : ''} class="${t.show && o === q.a || ok && mine(o) ? 'yes' : ok === false && mine(o) ? 'wrong' : ''}"><b>${L[i]}</b><span class="en">${en(o)}</span>${t.show ? `<small>${WORDS[o].ko}</small>` : ''}</button>`).join('')}</div>${t.show ? `<p class="soft">${q.part === 1 ? `<span class="en">${en(q.cue[0])}</span> ${WORDS[q.cue[0]].ko} = <span class="en">${en(q.a)}</span> ${WORDS[q.a].ko}` : `${esc(q.ko)}<br>${esc(q.why)}`}</p>` : ''}`;
    };
    const again = Object.keys(t.a).length ? `<button data-do="sreset">${S.sure ? '정말 지울까요? 한 번 더 누르기' : '답 지우고 새로 풀기'}</button>` : '';
    if (!graded) {
      const i = S.i || 0, q = SHEET[i], last = i + 1 === SHEET.length;
      return `${head(`시험 문제 ${i + 1} / ${SHEET.length}`)}<section class="band"><div class="in test">
<div class="row time"><b id="clock" role="timer">${t.end ? clock() : ''}</b><button data-do="sstart">${t.end ? '시간 다시 재기' : `시간 재기 (${MINUTES | 0}분 30초)`}</button></div>
${item(q)}
<div class="row ctr"><button data-do="sgo" data-id="${i - 1}" ${i ? '' : 'disabled'}>이전</button>${last ? '' : `<button class="go" data-do="sgo" data-id="${i + 1}">다음</button>`}${last || !left ? `<button class="yel" data-do="sgrade">채점하기${left ? ` (안 푼 문제 ${left}개)` : ''}</button>` : ''}</div>
<h2 class="later">문제 번호</h2><div class="nums">${SHEET.map((q, k) => `<button data-do="sgo" data-id="${k}" class="${t.a[q.id] ? 'did' : ''}" ${k === i ? 'aria-current="true"' : ''} aria-label="${k + 1}번${t.a[q.id] ? ', 풀었어요' : ''}">${k + 1}</button>`).join('')}</div><p class="soft" style="margin:8px 0 22px">파란 번호는 푼 문제예요. 고른 답은 저장돼서 나중에 이어서 풀 수 있어요.</p>${again}</div></section>`;
    }
    return `${head('시험 결과')}<section class="band"><div class="in"><p class="score">${good}<span style="font-size:.4em"> / ${SHEET.length}</span></p><p>첫 점수는 ${t.first}점이에요. ${t.show ? '정답과 뜻을 보고 있어요.' : bad.length ? '틀린 문제는 아래에서 답을 고치고 다시 채점할 수 있어요.' : '모두 맞혔어요!'}</p>
<div class="acts" style="margin-top:18px">${t.show || !(SHEET.length - good) ? '' : '<button class="go" data-do="sgrade">고친 답 다시 채점</button>'}${t.show ? '' : '<button data-do="sshow">정답과 뜻 보기<small>보고 나면 답을 고칠 수 없어요</small></button>'}${bad.length ? '<button class="yel" data-do="slearn">틀린 문제 단어 듣고 외우기<small>문제와 보기에 나온 단어가 모두 나와요</small></button>' : ''}${again}</div>
${[['틀린 문제', SHEET.filter(q => !t.ok[q.id])], ['맞은 문제', SHEET.filter(q => t.ok[q.id])]].map(([n, l]) => l.length ? `<h2 class="later">${n} ${l.length}개</h2><ol class="sheet">${l.map(q => `<li>${item(q)}</li>`).join('')}</ol>` : '').join('')}
<p class="soft" style="margin-top:18px">정답표가 없어 정답은 뜻과 문맥으로 정했어요. 선생님 답과 다르면 선생님 답이 맞아요.</p></div></section>`;
  },
};
const speed = () => `<div class="row speed" role="group" aria-label="말하기 속도와 자동 넘김"><span>속도</span>${Object.entries(SPEEDS).map(([k, v]) => `<button data-do="speed" data-id="${k}" aria-pressed="${k === store.speed}">${v[0]}</button>`).join('')}<button data-do="auto" aria-pressed="${store.auto}">자동 넘김 ${store.auto ? '켜짐' : '꺼짐'}</button></div>`;
const head = t => `<header class="band blue" style="padding-block:14px"><div class="in"><div class="top"><b>${t}</b><button data-do="home">${S.view === 'sheet' || S.view === 'talk' ? '처음으로' : '그만하기'}</button></div>${S.ids ? bar(S.i + (S.q && S.q.ok !== null || S.view === 'learn' ? 1 : 0), S.ids.length) : ''}</div></header>`;
function render() {
  $('#app').innerHTML = V[S.view]();
  if (S.view === 'home' && S.play) paint();
  if (S.view === 'quiz') { if (S.q.ok !== null) $('#nextq').focus({ preventScroll: true }); else $('#typed')?.focus({ preventScroll: true }); }
}
// 화면이 열릴 때 나는 소리
function sound() {
  if (S.view === 'learn') {
    awake(true);
    const me = S, i = S.i, id = S.ids[i], w = WORDS[id];
    // 마지막 단어까지 들었으면 반복이 켜져 있을 때 조금 더 쉬고 처음으로 돌아간다.
    const last = i + 1 === S.ids.length;
    const fin = f => { if (f && store.auto && S === me && S.i === i && (!last || store.loop)) timer = setTimeout(() => !last ? step(1) : store.loop === 'next' && S.set ? nextLearn() : restart(), (last ? 1800 : 900) / rate()); };
    say(w.affix ? enOf(id) : [['en', w.en], ['en', w.en]]).then(async f => {
      if (!f || S !== me || S.i !== i) return;
      if (!S.shown) { const my = turn; await wait(1500); if (my !== turn) return; S.shown = true; render(); }
      fin(await say([['ko', w.ko]]));
    });
  } else if (S.view === 'quiz' && S.q.ok === null && (S.mode === 'ear' || S.mode === 'spell')) sayWord(S.q.id);
}
function step(d) {
  const n = S.i + d;
  if (n < 0) return;
  if (n < S.ids.length) { S.i = n; S.shown = !store.hide; go(S); }
  else test(S.mode || 'ear', S.retry || S.ids, (S.round || 0) + 1);
  sound();
}
// 외우던 묶음을 첫 단어부터 다시. lap은 몇 번째 듣는지 센다.
function restart() {
  S.i = 0; S.lap = (S.lap || 1) + 1; S.shown = !store.hide;
  go(S); sound();
}
// 다음 묶음을 이어서 듣는다. 틀린 단어처럼 묶음이 아닌 목록은 처음부터 반복한다.
function nextLearn() {
  store.set = nextSet(); learn([...setIds(store.set)]); S.set = store.set; keep(); sound();
}
// 첫 화면에서 듣기: 누른 단어부터 아래로 차례대로 읽는다.
async function listen(id, follow) {
  const me = S; let ids = setIds(store.set), i = Math.max(0, ids.indexOf(id));
  clearTimeout(timer); me.follow = follow;
  for (;;) {
    me.play = ids[i]; paint(); awake(true);
    if (!await sayWord(ids[i], true)) return;
    const my = turn;
    await wait(900 / rate());
    if (my !== turn || S !== me) return;
    if (++i < ids.length) continue;
    if (store.loop === false) return hush();
    if (store.loop === 'next') { store.set = nextSet(); ids = setIds(store.set); save(); render(); }
    i = 0;
  }
}
const hush = () => { stop(); S.play = null; awake(false); render(); };
// 지금 읽는 단어를 위쪽 카드와 목록에 표시한다.
function paint() {
  const b = $('.next button'); $('.next .en').textContent = WORDS[S.play].en;
  b.dataset.do = 'hush'; b.dataset.id = S.play; b.textContent = '듣기 멈추기';
  for (const k of document.querySelectorAll('.words li')) {
    const on = k.querySelector('.spk').dataset.id === S.play; k.classList.toggle('now', on);
    if (on && S.follow) k.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}
const DO = {
  hush: () => hush(),
  home: () => { awake(false); const r = S.view === 'learn' || S.view === 'quiz' ? S : S.view === 'sheet' || S.view === 'talk' ? store.resume : null; clearTimeout(timer); go({ view: 'home' }); store.resume = r; save(); render(); },
  resume: () => { const r = store.resume; if (r.view === 'quiz' && r.q.ok !== null) { S = r; nextQ(); } else { go(r); sound(); } },
  subj: id => { store.subj = id; store.set = ({ test: 'c1', hw: 'h1', en: 's1', math: 'p1' })[id]; S.play = null; stop(); save(); render(); },
  set: id => { store.set = id; S.play = null; stop(); save(); render(); },
  say: (id, e) => {
    const me = S, i = S.i;
    clearTimeout(timer);
    if (S.view === 'home' && store.auto) return void listen(id, !e?.closest('.next'));
    // 외우는 중에 예시 단어나 쉬운 영어를 들었으면, 보던 단어로 돌아와 자동 넘김을 이어 간다.
    (id ? sayWord(id, S.view !== 'learn') : say([['en', WORDS[S.ids[i]].easy]])).then(f => { if (f && store.auto && S === me && S.view === 'learn' && S.i === i) sound(); });
  },
  easy: () => DO.say(),
  learn: () => { learn([...setIds(store.set)]); S.set = store.set; keep(); sound(); },
  test: m => { test(m, setIds(store.set)); sound(); },
  paper: () => { test('paper', probs('paper')); },
  sent: () => { test('sent', probs('sent')); },
  wlearn: () => { learn(wrongWords(), 'ear'); sound(); },
  wtest: () => { test('ear', wrongWords()); sound(); },
  wpaper: () => { test('paper', wrongProbs('paper')); },
  wsent: () => { test('sent', wrongProbs('sent')); },
  'again-learn': () => { const r = S; learn(studyIds(r.mode, r.wrong), r.mode); S.retry = r.wrong; S.round = r.round; keep(); sound(); },
  'again-test': () => { test(S.mode, S.wrong, S.round + 1); sound(); },
  ko: () => { S.q.ko = true; keep(); render(); },
  talk: () => { go({ view: 'talk' }); },
  tq: id => { say([['st', TALKS.find(t => t.id === id).q]]); },
  // 직접 쓴 답은 미리 만든 소리가 없어서 기기의 영어 음성으로 읽는다.
  ta: id => {
    const u = new SpeechSynthesisUtterance(talk(id));
    stop(); u.lang = 'en-US'; u.rate = rate(); speechSynthesis.speak(u);
  },
  tk: id => { S.hid = { ...S.hid, [id]: !S.hid?.[id] }; render(); $(`[data-do=tk][data-id=${id}]`).focus({ preventScroll: true }); },
  sheet: () => { go({ view: 'sheet', i: Math.max(0, SHEET.findIndex(q => !sheet().a[q.id])) }); },
  sgo: i => { go({ view: 'sheet', i: +i }); },
  sstart: () => { sheet().end = Date.now() + MINUTES * 60000; save(); render(); },
  sans: v => {
    const [q, o] = v.split('|'), t = sheet();
    t.a[q] = o; delete t.ok[q]; save(); render(); $(`[data-id="${v}"]`).focus({ preventScroll: true });
  },
  sgrade: () => {
    const t = sheet();
    for (const q of SHEET) {
      t.ok[q.id] = t.a[q.id] === q.a;
      // 틀린 문제의 정답 단어와 잘못 고른 단어를 "틀린 단어"에 모은다.
      if (!t.ok[q.id]) for (const k of [...q.cue, q.a, t.a[q.id]]) if (k) store.w[k] = { s: 0, x: true };
    }
    t.first ??= SHEET.filter(q => t.ok[q.id]).length; t.end = 0; go(S);
    $('#live').textContent = `${SHEET.length}문제 중 ${SHEET.filter(q => t.ok[q.id]).length}개 맞았어요`;
  },
  sshow: () => { sheet().show = true; go(S); },
  slearn: () => { learn([...new Set(sheetWrong().flatMap(q => [...q.cue, ...q.opts]))], 'read'); sound(); },
  sreset: () => { if (S.sure) { store.sheet = null; go({ view: 'sheet', i: 0 }); } else { S = { ...S, sure: true }; render(); } },
  prev: () => step(-1), next: () => step(1),
  restart: () => restart(),
  totest: () => { S.i = S.ids.length - 1; step(1); },
  loop: () => {
    store.loop = ENDS[(ENDS.findIndex(e => e[0] === store.loop) + 1) % ENDS.length][0]; save(); render();
    // 마지막 단어에서 바꾸면 그 단어를 다시 들려준 뒤 고른 대로 이어 가고, 멈추기를 고르면 넘어가려던 것을 취소한다.
    if (S.view === 'learn' && S.i + 1 === S.ids.length) { clearTimeout(timer); if (store.loop && store.auto) sound(); }
  },
  replay: () => { clearTimeout(timer); sound(); },
  speed: k => {
    store.speed = k; clearTimeout(timer); save(); render();
    if (S.view === 'learn') sound(); else if (S.view === 'home') S.play ? listen(S.play, S.follow) : sayWord($('.next [data-id]').dataset.id, false);
    else if (S.q) S.q.ok !== null ? tell() : sound();
  },
  show: () => { S.shown = true; render(); },
  auto: () => { store.auto = !store.auto; clearTimeout(timer); if (S.view === 'home' && S.play) hush(); save(); render(); if (store.auto) { if (S.view === 'learn') sound(); else if (S.view === 'quiz' && S.q.ok) tell(); } },
  hide: () => { store.hide = !store.hide; S.shown = !store.hide; clearTimeout(timer); save(); render(); sound(); },
  hear: () => S.q.ok !== null ? tell() : sound(), hearboth: () => tell(),
  pick: id => { S.q.pick = id; grade(id === answer()); },
  giveup: () => grade(false),
  nextq: () => nextQ(),
  reset: () => { stop(); if (S.sure) { store.w = {}; store.resume = store.sheet = null; save(); S = { view: 'home' }; } else S = { view: 'home', sure: true }; render(); },
};
addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) DO[b.dataset.do](b.dataset.id, b); });
addEventListener('submit', e => { e.preventDefault(); const v = $('#typed').value; if (!norm(v)) return; S.q.typed = v; grade(norm(v) === norm(WORDS[answer()].en)); });
addEventListener('input', e => { if (e.target.id === 'typed') S.q.typed = e.target.value;
  const k = e.target.dataset.talk;
  if (k) { (store.talk ||= {})[k] = e.target.value; save(); const b = $(`[data-do=ta][data-id=${k}]`); if (b) b.disabled = !e.target.value.trim(); }
 });
addEventListener('keydown', e => { if (S.view === 'quiz' && S.q.ok === null && S.q.opts.length && /^[1-4]$/.test(e.key)) { const o = S.q.opts[e.key - 1]; if (o) DO.pick(o); } });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
const start = d => { if (d?.S && V[d.S.view]) S = { ...d.S, play: null }; render(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
