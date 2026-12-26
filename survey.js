// Football & Travel Survey.
// Answers go to the existing Google Form, so they land in the same private sheet
// as the earlier ones. Both languages send the form's own English option text.
// If a question or option changes in the Google Form, change it here too:
// Google silently drops a submission whose options don't match.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScqGQQNbB5Rkv0N7ngOa4rutdJPMOLnoxb7qHhuca5wXfkFIw/formResponse';
const BALL = new URL('ball.svg', document.currentScript.src).href;
const lang = document.documentElement.lang === 'tr' ? 'tr' : 'en';

// Prize draw. If anything here changes, change terms/, tr/terms/, the meta tags
// in both index.html files and the share images too.
const DRAW = {
  closes: Date.parse('2027-02-07T23:59:59Z'), // after this the page stops offering the draw
  // Entry id of the form's optional short-answer question "Email use".
  useEntry: 1063308372,
  en: { tag: '£50 draw', card: 'Amazon.co.uk gift card', drawn: 'Draw', date: '9 Feb 2027', prize: 'Win a £50 Amazon voucher', how: 'Finish the survey and leave your email to enter the draw.',
    rules: 'One winner. UK residents aged 18+. Closes 7 February 2027.', terms: 'Draw terms',
    title: 'Enter the draw for a £50 Amazon voucher', hint: 'Leave your email to enter. We’ll only use it for what you tick below.',
    enter: 'Enter me in the draw. I live in the UK, I’m 18 or over and I accept the ', termsLink: 'draw terms',
    chat: 'I’m happy to have a 10-minute chat about my football trips.',
    app: 'Email me when the app is ready to try.', free: 'The last two are optional and don’t affect the draw.',
    needEmail: 'Please type your email.', badEmail: 'That email address doesn’t look right. Please check it.', needTick: 'Tick at least one box, so we know what your email is for.',
    skip: 'Send without my email', entered: 'You’re in the draw!', next: 'We’ll pick the winner at random on 9 February 2027 and email them.' },
  tr: { tag: '£50 çekiliş', card: 'Amazon.co.uk hediye kartı', drawn: 'Çekiliş', date: '9 Şubat 2027', prize: '£50 Amazon hediye kartı kazanın', how: 'Anketi bitirip e-postanızı bırakın, çekilişe katılın.',
    rules: 'Tek kazanan. Birleşik Krallık’ta yaşayan 18 yaş ve üzeri kişiler. Son gün 7 Şubat 2027.', terms: 'Çekiliş koşulları',
    title: '£50 Amazon hediye kartı çekilişine katılın', hint: 'Katılmak için e-postanızı bırakın. Sadece aşağıda işaretledikleriniz için kullanırız.',
    enter: 'Beni çekilişe ekleyin. Birleşik Krallık’ta yaşıyorum, 18 yaşında ya da daha büyüğüm ve şunları kabul ediyorum: ', termsLink: 'çekiliş koşulları',
    chat: 'Futbol seyahatlerim hakkında 10 dakikalık bir sohbete varım.',
    app: 'Uygulama denemeye hazır olunca bana e-posta gönderin.', free: 'Son ikisi isteğe bağlıdır ve çekilişi etkilemez.',
    needEmail: 'Lütfen e-postanızı yazın.', badEmail: 'E-posta adresi doğru görünmüyor. Lütfen kontrol edin.', needTick: 'E-postanızı ne için kullanacağımızı bilmemiz için en az bir kutuyu işaretleyin.',
    skip: 'E-postamı bırakmadan gönder', entered: 'Çekilişe katıldınız!', next: 'Kazananı 9 Şubat 2027’de rastgele seçip e-posta ile haber vereceğiz.' },
};
const T = DRAW[lang];
const drawOn = () => Date.now() < DRAW.closes && answers.age?.value !== 'Under 18';

const UI = {
  en: { next: 'Next', back: 'Back', skip: 'Skip', other: 'Other', otherLabel: 'Your answer', send: 'Send answers', sending: 'Sending…',
    needText: 'Please type an answer.', badEmail: 'That email address doesn’t look right. Check it, or leave it empty.',
    failed: 'Your answers weren’t sent. Check your connection and try again.',
    goal: 'GOAL!', thanks: 'Thank you for taking part!', done: 'Your answers have been sent. You can close this page.',
    already: 'You’ve already taken part', once: 'Your answers were sent from this device, and it’s one entry per device. Thank you!' },
  tr: { next: 'İleri', back: 'Geri', skip: 'Geç', other: 'Diğer', otherLabel: 'Cevabınız', send: 'Cevapları gönder', sending: 'Gönderiliyor…',
    needText: 'Lütfen bir cevap yazın.', badEmail: 'E-posta adresi doğru görünmüyor. Kontrol edin ya da boş bırakın.',
    failed: 'Cevaplarınız gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
    goal: 'GOL!', thanks: 'Katıldığınız için teşekkürler!', done: 'Cevaplarınız gönderildi. Bu sayfayı kapatabilirsiniz.',
    already: 'Ankete zaten katıldınız', once: 'Cevaplarınız bu cihazdan gönderildi ve her cihazdan bir kez katılabilirsiniz. Teşekkürler!' },
}[lang];

// options: [value sent to the form, Turkish label]
const Q = {
  age: { entry: 1514081636, en: 'How old are you?', tr: 'Kaç yaşındasınız?',
    options: [['Under 18', '18 yaşından küçük'], ['18–24'], ['25–34'], ['35–44'], ['45–54'], ['55+']] },
  country: { entry: 104061604, type: 'text', en: 'Which country do you live in?', tr: 'Hangi ülkede yaşıyorsunuz?' },
  trips: { entry: 2055948840, en: 'How many times a year do you travel abroad?', tr: 'Yılda kaç kez yurt dışına seyahat ediyorsunuz?',
    options: [['0'], ['1'], ['2–3'], ['4–5'], ['6+']] },
  football: { entry: 1101515802, en: 'How many times have you travelled abroad mainly to watch a football match?', tr: 'Esas amacı futbol maçı izlemek olan kaç yurt dışı seyahati yaptınız?',
    options: [['Never', 'Hiç'], ['1'], ['2–3'], ['4+']] },
  wanted: { entry: 1037764510, en: 'On a trip or holiday, have you ever wanted to watch a local match?', tr: 'Bir seyahatte ya da tatilde, gittiğiniz yerde maç izlemek istediğiniz oldu mu?',
    options: [['Yes', 'Evet'], ['No', 'Hayır']] },
  went: { entry: 147370138, other: true, en: 'Did you go? If not, why not?', tr: 'Maça gittiniz mi? Gitmediyseniz neden?',
    options: [['I went', 'Gittim'], ['There was no match while I was there', 'Ben oradayken maç yoktu'], ["I didn't know which matches were on", 'Hangi maçların olduğunu bilmiyordum'], ['No tickets', 'Bilet yoktu'], ['Too hard to organise', 'Organize etmesi çok zordu'], ['Too expensive', 'Çok pahalıydı']] },
  found: { entry: 222875078, optional: true, other: true, hint: true, en: 'How did you find out about the match?', tr: 'Maçtan nasıl haberdar oldunuz?',
    options: [['Club website', 'Kulübün sitesi'], ['Google'], ['Social media', 'Sosyal medya'], ['Friends', 'Arkadaşlar'], ['Travel agent', 'Seyahat acentesi']] },
  ticket: { entry: 2003116255, optional: true, other: true, hint: true, en: 'Where did you get your ticket?', tr: 'Bileti nereden aldınız?',
    options: [['Club website', 'Kulübün sitesi'], ['Resale site', 'İkinci el bilet sitesi'], ['Travel agent or package', 'Seyahat acentesi ya da paket tur'], ['At the stadium on the day', 'Maç günü stadyumdan']] },
  decided: { entry: 844060882, optional: true, hint: true, en: 'When did you decide to go to the match?', tr: 'Maça gitmeye ne zaman karar verdiniz?',
    options: [['Before I booked the trip', 'Seyahati ayarlamadan önce'], ['After I booked', 'Seyahati ayarladıktan sonra'], ['When I was already there', 'Oraya vardıktan sonra']] },
  change: { entry: 385026311, optional: true, hint: true, en: 'Did the match change your trip?', tr: 'Maç seyahatinizi değiştirdi mi?',
    options: [['No', 'Hayır'], ['I stayed an extra night', 'Bir gece fazla kaldım'], ['I went somewhere new', 'Yeni bir yere gittim'], ['The whole trip was for the match', 'Bütün seyahat maç içindi']] },
  cost: { entry: 1502157076, optional: true, hint: true, en: 'Roughly how much did the match ticket cost?', tr: 'Maç bileti yaklaşık ne kadardı?',
    options: [['Under £30', '£30’dan az'], ['£30–60'], ['£60–100'], ['£100+']] },
  spend: { entry: 1595332282, optional: true, hint: true, en: 'Roughly how much did you spend on the rest of the trip: travel, hotel and food?', tr: 'Seyahatin geri kalanına (yol, otel, yemek) yaklaşık ne kadar harcadınız?',
    options: [['Under £100', '£100’dan az'], ['£100–300'], ['£300–600'], ['£600+']] },
  email: { entry: 1347914985, type: 'email', optional: true, en: 'Would you be happy to have a 10-minute chat about your football trips?', tr: 'Futbol seyahatleriniz hakkında 10 dakikalık bir sohbete ne dersiniz?' },
};
const HINT = { en: 'Think about the last match you watched on a trip.', tr: 'Seyahatte izlediğiniz son maçı düşünün.' }[lang];
const EMAIL_HINT = { en: 'Leave your email if so. It’s optional, and only used to arrange the chat.', tr: 'Uygunsa e-postanızı bırakın. İsteğe bağlıdır, sadece görüşmeyi ayarlamak için kullanılır.' }[lang];
const EMAIL_OK = /^[a-z0-9._%+'-]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

// One entry per device: remembered in this browser, for both languages.
// It is a light block. Opening the page with ?again clears it, for testing.
const memory = {
  key: 'survey-sent',
  get() { try { return localStorage.getItem(this.key); } catch { return null; } },
  set(value) { try { localStorage.setItem(this.key, value); } catch { /* storage is off: allow it */ } },
  clear() { try { localStorage.removeItem(this.key); } catch { /* nothing stored */ } },
};
if (new URLSearchParams(location.search).has('again')) memory.clear();

const answers = {}; // id -> { value, other }
let at = 0;

// Only people who went to a match see the questions about it.
function path() {
  const ids = ['age', 'country', 'trips', 'football', 'wanted'];
  if (answers.wanted?.value !== 'No') ids.push('went');
  if (!answers.went || answers.went.value === 'I went') {
    if (answers.wanted?.value !== 'No') ids.push('found', 'ticket', 'decided', 'change', 'cost', 'spend');
  }
  return [...ids, 'email'];
}

function payload() {
  const data = new URLSearchParams({ fvv: '1', pageHistory: '0' });
  for (const id of path()) {
    const a = answers[id];
    if (!a) continue;
    const key = 'entry.' + Q[id].entry;
    data.set(key, a.other ? '__other_option__' : a.value);
    if (a.other) data.set(key + '.other_option_response', a.value);
    if (a.use && DRAW.useEntry) data.set('entry.' + DRAW.useEntry, a.use);
  }
  return data;
}

const $ = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};
const card = document.getElementById('card');
const intro = document.getElementById('intro');
const tag = document.getElementById('tag');
const ball = document.querySelector('.ball');
const backBtn = document.getElementById('back');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const termsLink = text => $('a', { href: 'terms/', target: '_blank', textContent: text });
tag.textContent = T.tag;
// A drawn gift card. Amazon is named in plain text only: no logo without their permission.
function voucher() {
  const el = $('div', { className: 'voucher' },
    $('div', { className: 'face' }, $('b', { textContent: '£50' }), $('span', { textContent: T.card })),
    $('div', { className: 'stub' }, $('i'), $('span', {}, T.drawn, $('br'), T.date)));
  el.setAttribute('aria-hidden', 'true');
  return el;
}
const ticket = $('div', { className: 'prize' }, $('strong', { textContent: T.prize }), voucher(),
  $('p', { className: 'small' }, T.how + ' ' + T.rules + ' ', termsLink(T.terms)));
intro.append(ticket);
backBtn.textContent = UI.back;
backBtn.onclick = () => { at--; render('prev'); };

function save(id, answer) {
  if (answer) answers[id] = answer; else delete answers[id];
  at++;
  render('next');
}

// Restart a CSS animation by swapping its class.
function play(el, name) {
  el.classList.remove('drop', 'kick', 'next', 'prev');
  void el.offsetWidth;
  el.classList.add(name);
}

// Move the ball (and the pitch behind it) to a point between 0 and 1.
function moveBall(p) {
  document.documentElement.style.setProperty('--p', p);
  const distance = p * (ball.parentNode.clientWidth - ball.clientWidth);
  ball.firstElementChild.style.rotate = distance / (Math.PI * ball.clientWidth) * 360 + 'deg';
}


function textForm(id, { label, button, check, value = '', type = 'text', placeholder = '' }) {
  const input = $('input', { type, value, placeholder, maxLength: 150, autocomplete: id === 'country' ? 'country-name' : type === 'email' ? 'email' : 'off' });
  input.setAttribute('aria-label', label);
  const error = $('p', { className: 'error', role: 'alert' });
  const submit = $('button', { className: 'primary', textContent: button });
  const form = $('form', { noValidate: true }, input, error, submit);
  form.onsubmit = e => {
    e.preventDefault();
    const text = input.value.trim();
    error.textContent = check(text) || '';
    if (error.textContent) input.focus(); else form.done(text, submit, error);
  };
  return form;
}

// Last step while the draw is open: one email, separate permissions.
function drawForm(saved) {
  const input = $('input', { type: 'email', value: saved?.value || '', placeholder: 'name@example.com', maxLength: 150, autocomplete: 'email' });
  input.setAttribute('aria-label', lang === 'tr' ? 'E-posta' : 'Email');
  const tick = (on, ...text) => {
    const box = $('input', { type: 'checkbox', checked: !!on });
    return { box, row: $('label', { className: 'tick' }, box, $('span', {}, ...text)) };
  };
  const enter = tick(saved?.use?.includes('Draw'), T.enter, termsLink(T.termsLink), '.');
  const chat = tick(saved?.use?.includes('Chat'), T.chat);
  const app = tick(saved?.use?.includes('App'), T.app);
  const error = $('p', { className: 'error', role: 'alert' });
  const submit = $('button', { className: 'primary', textContent: UI.send });
  const skip = $('button', { type: 'button', className: 'text', textContent: T.skip });
  const form = $('form', { noValidate: true }, input, enter.row, chat.row, app.row, $('p', { className: 'hint', textContent: T.free }), error, submit, skip);
  form.onsubmit = e => {
    e.preventDefault();
    const value = input.value.trim();
    const use = [enter.box.checked && 'Draw', chat.box.checked && 'Chat', app.box.checked && 'App'].filter(Boolean).join(' + ');
    error.textContent = !value ? T.needEmail : !EMAIL_OK.test(value) ? T.badEmail : !use ? T.needTick : '';
    if (error.textContent) return (value && EMAIL_OK.test(value) ? enter.box : input).focus();
    answers.email = { value, use };
    skip.hidden = true;
    send(submit, error);
  };
  skip.onclick = () => {
    delete answers.email;
    skip.hidden = true;
    send(submit, error);
  };
  return form;
}

// Shown instead of the survey when this device has already sent it.
function alreadySent() {
  backBtn.hidden = tag.hidden = intro.hidden = true;
  const title = $('h1', { textContent: UI.already, tabIndex: -1 });
  title.style.fontSize = '2.6rem';
  card.replaceChildren(title, $('p', { className: 'hint', textContent: UI.once }));
  if (memory.get().startsWith('Draw') && Date.now() < DRAW.closes)
    card.append($('div', { className: 'prize' }, voucher(), $('strong', { textContent: T.entered }), $('p', { textContent: T.next })));
  moveBall(1);
  scrollTo(0, 0);
}

async function send(button, error) {
  if (memory.get()) return alreadySent(); // sent from another tab meanwhile
  button.disabled = true;
  button.textContent = UI.sending;
  try {
    // Google doesn't let other sites read the reply, so only a network failure shows up here.
    await fetch(FORM, { method: 'POST', mode: 'no-cors', body: payload() });
  } catch {
    button.disabled = false;
    button.textContent = UI.send;
    error.textContent = UI.failed;
    const skip = button.parentNode.querySelector('.text');
    if (skip) skip.hidden = false;
    return;
  }
  memory.set(answers.email?.use || 'Sent');
  backBtn.hidden = true;
  tag.hidden = true;
  intro.hidden = true;
  moveBall(1);
  celebrate();
}

// The net: a grid pushed outwards around the point where the ball lands.
const HIT = { x: 232, y: 62 };
function mesh(push) {
  const point = (x, y) => {
    const k = push * Math.exp(-((x - HIT.x) ** 2 + (y - HIT.y) ** 2) / 1800);
    return `${(x + (x - HIT.x) * k * .03).toFixed(1)} ${(y - k).toFixed(1)}`;
  };
  let d = '';
  for (let x = 40; x <= 280; x += 16) for (let y = 28; y <= 172; y += 8) d += (y === 28 ? 'M' : 'L') + point(x, y);
  for (let y = 28; y <= 172; y += 16) for (let x = 40; x <= 280; x += 8) d += (x === 40 ? 'M' : 'L') + point(x, y);
  return d;
}

function celebrate() {
  const title = $('h1', { textContent: UI.thanks, tabIndex: -1 });
  title.style.fontSize = '2.6rem';
  card.innerHTML = `<svg class="scene" viewBox="0 0 320 200" aria-hidden="true">
    <path class="mesh" d="${mesh(calm ? 6 : 0)}"/><path class="frame" d="M36 176V24H284V176"/><path d="M0 176H320" stroke="#fff" stroke-width="3"/>
    <g class="shot" style="transform-origin:${HIT.x}px ${HIT.y}px"><image href="${BALL}" x="${HIT.x - 19}" y="${HIT.y - 19}" width="38" height="38"/></g>
    <text class="shout" x="150" y="140">${UI.goal}</text></svg>`;
  const entered = answers.email?.use?.startsWith('Draw');
  card.append(title);
  if (entered) card.append($('div', { className: 'prize' }, voucher(), $('strong', { textContent: T.entered }), $('p', { textContent: T.next })));
  card.append($('p', { className: 'hint', textContent: UI.done }));
  scrollTo(0, 0);
  title.focus({ preventScroll: true });
  if (calm) return;

  const net = card.querySelector('.mesh'), start = performance.now() + 560;
  requestAnimationFrame(function ripple(now) {
    const t = Math.max(0, (now - start) / 1000);
    if (t) net.setAttribute('d', mesh(6 + 22 * Math.exp(-3.5 * t) * Math.cos(15 * t)));
    if (t < 1.6) requestAnimationFrame(ripple);
  });
  for (let i = 0; i < 44; i++) {
    const paper = $('i', { className: 'paper' });
    paper.style.left = Math.random() * 100 + '%';
    paper.style.background = ['#ffd84a', '#fff', '#e5342b', '#2f6fe0'][i % 4];
    document.body.append(paper);
    const drift = Math.random() * 120 - 60, turn = Math.random() * 1400 - 700;
    paper.animate(
      [{ transform: 'none' }, { transform: `translate(${drift}px, 110vh) rotate3d(1, .6, .4, ${turn}deg)` }],
      { duration: 2200 + Math.random() * 1800, delay: 600 + Math.random() * 700, easing: 'cubic-bezier(.3,.2,.7,1)', fill: 'backwards' },
    ).onfinish = () => paper.remove();
  }
}

function render(move) {
  const ids = path(), id = ids[at], q = Q[id], saved = answers[id];
  // word joiners keep "10-minute" on one line
  const title = $('h2', { textContent: q[lang].replace('-', '\u2060-\u2060'), tabIndex: -1 });
  const parts = [title];
  const draw = drawOn();
  if (q.hint) parts.push($('p', { className: 'hint', textContent: HINT }));

  if (q.type === 'email' && draw) {
    title.textContent = T.title;
    parts.push($('p', { className: 'hint', textContent: T.hint }), drawForm(saved));
  } else if (q.type === 'email') {
    parts.push($('p', { className: 'hint', textContent: EMAIL_HINT }));
    const form = textForm(id, { label: lang === 'tr' ? 'E-posta' : 'Email', type: 'email', placeholder: 'name@example.com', button: UI.send, value: saved?.value,
      check: t => t && !EMAIL_OK.test(t) && UI.badEmail });
    form.done = (text, button, error) => {
      if (text) answers[id] = { value: text, use: 'Chat' }; else delete answers[id];
      send(button, error);
    };
    parts.push(form);
  } else if (q.type === 'text') {
    const form = textForm(id, { label: q[lang], button: UI.next, value: saved?.value, check: t => !t && UI.needText });
    form.done = text => save(id, { value: text });
    parts.push(form);
  } else {
    let picked = false;
    const list = $('div', { className: 'options' });
    const press = b => list.querySelectorAll('.option').forEach(o => o.setAttribute('aria-pressed', o === b));
    const option = (label, pressed, onclick) => {
      const b = $('button', { type: 'button', className: 'option', textContent: label, onclick });
      b.setAttribute('aria-pressed', pressed);
      list.append(b);
      return b;
    };
    for (const [value, tr] of q.options)
      option(lang === 'tr' && tr || value, saved?.value === value && !saved.other, e => {
        if (picked || e.detail > 1) return; // a double click must not answer the next question too
        picked = true;
        press(e.currentTarget);
        setTimeout(() => save(id, { value }), calm ? 0 : 320); // let the ball roll in
      });
    parts.push(list);
    if (q.other) {
      const form = textForm(id, { label: UI.otherLabel, placeholder: UI.otherLabel, button: UI.next, value: saved?.other ? saved.value : '', check: t => !t && UI.needText });
      form.done = text => save(id, { value: text, other: true });
      form.hidden = !saved?.other;
      const b = option(UI.other, !!saved?.other, () => {
        if (picked) return;
        press(b);
        form.hidden = false;
        form.querySelector('input').focus();
      });
      parts.push(form);
    }
    if (q.optional) parts.push($('button', { type: 'button', className: 'text', textContent: UI.skip, onclick: () => save(id) }));
  }

  card.replaceChildren(...parts);
  intro.hidden = at > 0;
  backBtn.hidden = at === 0;
  tag.hidden = !draw || at === 0; // the first screen has the full ticket
  ticket.hidden = !draw;
  moveBall(at / ids.length);
  play(ball, move ? 'kick' : 'drop');
  if (move) {
    play(card, move);
    scrollTo(0, 0);
    title.focus({ preventScroll: true });
  }
}
if (memory.get()) alreadySent(); else render();
