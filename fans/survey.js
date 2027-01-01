// Football & Travel Survey, second version (Aziz's list of 27 Dec 2026, less his questions 9, 14, 17 and 18).
// Answers go to a Google Form. Both languages send the English option text.
// If a question or option changes in the Google Form, change it here too:
// Google silently drops a submission whose options don't match.
//
// ENTRY holds the form's entry number for each question. With FORM empty the page is a
// preview: nothing is sent and nothing is remembered.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdzZcz4KIwJ5vY0Gf2kDaHs5A4Xzclhr12gfjAp2l0jJIaXww/formResponse';
const ENTRY = {
  age: 629602584, country: 297724004, matches: 682623292, stadiums: 519341800, travelled: 1477773272, local: 106782125, whynot: 2012723932, found: 1266411385,
  hardest: 1370287531, booked: 1137670794, spend: 1935550767, app: 2073629687, best: 478286587, missing: 1634472076,
  email: 1324661635, use: 1215821286, // the form's short-answer questions "Email" and "Email use"
};
const BALL = new URL('ball.svg', document.currentScript.src).href;
const lang = document.documentElement.lang === 'tr' ? 'tr' : 'en';

// Prize draw. If anything here changes, change terms/, tr/terms/, the meta tags
// in both index.html files and the share images too.
const DRAW = {
  closes: Date.parse('2027-02-07T23:59:59Z'), // after this the page stops offering the draw
  en: { tag: '£50 draw', card: 'Amazon.co.uk gift card', drawn: 'Draw', date: '9 Feb 2027', prize: 'Win a £50 Amazon voucher', how: 'Finish the survey and leave your email to enter.',
    rules: 'One winner. UK residents aged 18+. Closes 7 February 2027.', terms: 'Draw terms',
    title: 'Enter the draw for a £50 Amazon voucher', hint: 'Last step. Tick what you’d like, or just press send.',
    enter: 'Enter me in the draw. I live in the UK, I’m 18 or over and I accept the ', termsLink: 'draw terms',
    chat: 'I’m happy to have a 10-minute chat about my football trips.',
    app: 'Email me when the app is ready to try.', free: 'The last two are optional and don’t affect the draw.',
    needEmail: 'Please type your email.', badEmail: 'That email address doesn’t look right. Please check it.', stayTitle: 'Want to help shape the app?',
    email: 'Your email', emailUse: 'We’ll only use it for what you ticked.', sendIn: 'Send and enter the draw', sendOut: 'Send without entering the draw', entered: 'You’re in the draw!', next: 'We’ll pick the winner at random on 9 February 2027 and email them.' },
  tr: { tag: '£50 çekiliş', card: 'Amazon.co.uk hediye kartı', drawn: 'Çekiliş', date: '9 Şubat 2027', prize: '£50 Amazon hediye kartı kazanın', how: 'Anketi bitirip e-postanızı bırakın, çekilişe katılın.',
    rules: 'Tek kazanan. Birleşik Krallık’ta yaşayan 18 yaş ve üzeri kişiler. Son gün 7 Şubat 2027.', terms: 'Çekiliş koşulları',
    title: '£50 Amazon hediye kartı çekilişine katılın', hint: 'Son adım. İstediklerinizi işaretleyin ya da doğrudan gönderin.',
    enter: 'Beni çekilişe ekleyin. Birleşik Krallık’ta yaşıyorum, 18 yaşında ya da daha büyüğüm ve şunları kabul ediyorum: ', termsLink: 'çekiliş koşulları',
    chat: 'Futbol seyahatlerim hakkında 10 dakikalık bir sohbete varım.',
    app: 'Uygulama denemeye hazır olunca bana e-posta gönderin.', free: 'Son ikisi isteğe bağlıdır ve çekilişi etkilemez.',
    needEmail: 'Lütfen e-postanızı yazın.', badEmail: 'E-posta adresi doğru görünmüyor. Lütfen kontrol edin.', stayTitle: 'Uygulamanın gelişmesine katkı vermek ister misiniz?',
    email: 'E-postanız', emailUse: 'Sadece işaretledikleriniz için kullanırız.', sendIn: 'Gönder ve çekilişe katıl', sendOut: 'Çekilişe katılmadan gönder', entered: 'Çekilişe katıldınız!', next: 'Kazananı 9 Şubat 2027’de rastgele seçip e-posta ile haber vereceğiz.' },
};
const T = DRAW[lang];
// Offered until it closes, and only to adults in the UK once we know those answers.
const drawOn = () => Date.now() < DRAW.closes && answers.age?.value !== 'Under 18' && (answers.country?.value || 'UK') === 'UK';

const UI = {
  en: { next: 'Next', back: 'Back', skip: 'Skip', other: 'Other', otherLabel: 'Your answer', send: 'Send answers', sending: 'Sending…',
    needText: 'Please type an answer.', needPick: 'Choose at least one answer.', preview: 'This is a preview, so nothing was sent.',
    underTitle: 'Thank you for your interest', under: 'This survey is for people aged 18 or over, so it ends here. Nothing was sent.',
    failed: 'Your answers weren’t sent. Check your connection and try again.',
    goal: 'GOAL!', thanks: 'Thank you for taking part!', done: 'Your answers have been sent. You can close this page.',
    already: 'You’ve already taken part', once: 'Your answers were sent from this device, and it’s one entry per device. Thank you!' },
  tr: { next: 'İleri', back: 'Geri', skip: 'Geç', other: 'Diğer', otherLabel: 'Cevabınız', send: 'Cevapları gönder', sending: 'Gönderiliyor…',
    needText: 'Lütfen bir cevap yazın.', needPick: 'En az bir cevap seçin.', preview: 'Bu bir önizleme, hiçbir şey gönderilmedi.',
    underTitle: 'İlginiz için teşekkürler', under: 'Bu anket 18 yaş ve üzeri kişiler içindir, bu yüzden burada bitiyor. Hiçbir şey gönderilmedi.',
    failed: 'Cevaplarınız gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
    goal: 'GOL!', thanks: 'Katıldığınız için teşekkürler!', done: 'Cevaplarınız gönderildi. Bu sayfayı kapatabilirsiniz.',
    already: 'Ankete zaten katıldınız', once: 'Cevaplarınız bu cihazdan gönderildi ve her cihazdan bir kez katılabilirsiniz. Teşekkürler!' },
}[lang];

// options: [value sent to the form, Turkish label]
// en / tr: the question, or [if they travelled for a match, if they saw one on another trip].
// {app} becomes the name of the app they chose.
const Q = {
  age: { two: true, en: 'How old are you?', tr: 'Kaç yaşındasınız?',
    options: [['Under 18', '18 yaşından küçük'], ['18–24'], ['25–34'], ['35–44'], ['45–54'], ['55+']] },
  country: { two: true, flags: true, other: true, en: 'Which country do you live in?', tr: 'Hangi ülkede yaşıyorsunuz?',
    options: [['UK', 'Birleşik Krallık'], ['Ireland', 'İrlanda'], ['Germany', 'Almanya'], ['Spain', 'İspanya'], ['Italy', 'İtalya'], ['France', 'Fransa'], ['Netherlands', 'Hollanda'], ['Türkiye']] },
  matches: { en: 'How many football matches did you go to in the last 12 months?', tr: 'Son 12 ayda kaç futbol maçına gittiniz?',
    options: [['None', 'Hiç'], ['1–2'], ['3–10'], ['11–30'], ['More than 30', '30’dan fazla']] },
  stadiums: { en: 'How many different stadiums did you visit for those matches?', tr: 'Bu maçlar için kaç farklı stadyuma gittiniz?',
    options: [['1'], ['2–3'], ['4–10'], ['11–20'], ['More than 20', '20’den fazla']] },
  travelled: { en: 'Have you ever travelled to another city or country mainly to watch a match?', tr: 'Esas amacı maç izlemek olan bir şehir dışı ya da yurt dışı seyahati yaptınız mı?',
    options: [['Yes', 'Evet'], ['No', 'Hayır']] },
  local: { en: 'On a trip you took for another reason, have you ever watched a local match?', tr: 'Başka bir nedenle çıktığınız bir seyahatte, gittiğiniz yerde maç izlediniz mi?',
    options: [['Yes', 'Evet'], ['No', 'Hayır']] },
  whynot: { other: true, en: 'Why not?', tr: 'Neden izlemediniz?',
    options: [['There was no match while I was there', 'Ben oradayken maç yoktu'], ['I didn’t know which matches were on', 'Hangi maçların olduğunu bilmiyordum'], ['No tickets', 'Bilet yoktu'], ['Too hard to organise', 'Organize etmesi çok zordu'], ['Too expensive', 'Çok pahalıydı'], ['I wasn’t interested', 'İlgimi çekmedi']] },
  found: { type: 'many', other: true, en: ['How do you usually find matches to go to?', 'How did you find the match?'], tr: ['Gideceğiniz maçları genellikle nasıl buluyorsunuz?', 'Maçı nasıl buldunuz?'],
    options: [['A football app', 'Futbol uygulaması'], ['Google'], ['Friends', 'Arkadaşlar'], ['Blogs', 'Bloglar'], ['Social media', 'Sosyal medya'], ['Club or league websites', 'Kulüp ya da lig siteleri'], ['AI, such as ChatGPT', 'Yapay zekâ (ChatGPT gibi)']] },
  hardest: { other: true, en: ['What is usually the hardest part of organising it?', 'What was the hardest part of organising it?'], tr: ['Bunu organize etmenin genellikle en zor yanı nedir?', 'Bunu organize etmenin en zor yanı neydi?'],
    options: [['Finding out which matches are on', 'Hangi maçların olduğunu öğrenmek'], ['Getting a ticket', 'Bilet bulmak'], ['The date or kick-off time changing', 'Maç gününün ya da saatinin değişmesi'], ['Getting to the ground', 'Stadyuma ulaşmak'], ['Choosing where to stay', 'Kalacak yer seçmek'], ['Nothing is hard', 'Zor bir yanı yok']] },
  booked: { other: true, en: ['On your last trip for a match, where did you book your place to stay?', 'On that trip, where did you book your place to stay?'], tr: ['Maç için son seyahatinizde kalacak yeri nereden ayarladınız?', 'O seyahatte kalacak yeri nereden ayarladınız?'],
    options: [['Booking.com'], ['Airbnb'], ['The hotel’s own website', 'Otelin kendi sitesi'], ['Another travel website', 'Başka bir seyahat sitesi'], ['Travel agent or package', 'Seyahat acentesi ya da paket tur'], ['I stayed with friends or family', 'Arkadaşlarımda ya da ailemde kaldım'], ['I didn’t stay overnight', 'Gece kalmadım']] },
  spend: { en: 'Roughly how much did you spend, just for yourself, on the rest of that trip: travel, hotel and food?', tr: 'O seyahatin geri kalanına (yol, otel, yemek) sadece kendiniz için yaklaşık ne kadar harcadınız?',
    options: [['Under £100', '£100’dan az'], ['£100–300'], ['£300–600'], ['£600+']] },
  app: { optional: true, other: true, max: 40, en: 'Which app do you use most to find matches or keep a record of them?', tr: 'Maç bulmak ya da gittiğiniz maçların kaydını tutmak için en çok hangi uygulamayı kullanıyorsunuz?',
    options: [['Futbology'], ['Momento'], ['None', 'Hiçbiri']] },
  best: { type: 'text', optional: true, en: 'What is the best thing about {app}?', tr: '{app} uygulamasının en iyi yanı nedir?' },
  missing: { type: 'text', optional: true, en: 'What is {app} missing?', tr: '{app} uygulamasında eksik olan nedir?' },
  email: { type: 'email' },
  under: { type: 'end' }, // under 18: the survey stops
};
// Drawn, because Windows doesn't show flag emoji.
const bands = (up, ...colours) => colours.map((c, i) => `<path fill="${c}" d="${up ? `M${i * 10} 0h10v20h-10z` : `M0 ${i * 20 / 3}h30v${20 / 3}H0z`}"/>`).join('');
const FLAGS = {
  UK: '<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#c8102e" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>',
  Ireland: bands(true, '#169b62', '#fff', '#ff883e'),
  Germany: bands(false, '#000', '#d00', '#ffce00'),
  Spain: '<path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/>',
  Italy: bands(true, '#008c45', '#fff', '#cd212a'),
  France: bands(true, '#000091', '#fff', '#e1000f'),
  Netherlands: bands(false, '#ae1c28', '#fff', '#21468b'),
  Türkiye: '<path fill="#e30a17" d="M0 0h30v20H0z"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/><path fill="#fff" d="M15.3 10l4.5 1.5-2.8-3.9v4.8l2.8-3.9z"/>',
};
const MANY_HINT = { en: 'Choose all that apply.', tr: 'Uygun olanların hepsini seçin.' }[lang];
const EMAIL_OK = /^[a-z0-9._%+'-]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

// One entry per device: remembered in this browser, for both languages.
// It is a light block. Opening the page with ?again clears it, for testing.
const memory = {
  key: 'survey-2-sent', // its own name, so sending the first survey doesn't block this one
  get() { if (!FORM) return null; try { return localStorage.getItem(this.key); } catch { return null; } },
  set(value) { if (!FORM) return; try { localStorage.setItem(this.key, value); } catch { /* storage is off: allow it */ } },
  clear() { try { localStorage.removeItem(this.key); } catch { /* nothing stored */ } },
};
if (FORM && new URLSearchParams(location.search).has('again')) memory.clear();

const answers = {}; // id -> { value, other }, { values, other } for "choose several", or {} if skipped
let at = 0;

// Who sees what. An unanswered split counts as the longer way, so the ball never rolls back.
function path() {
  const is = (id, value) => answers[id]?.value === value;
  if (is('age', 'Under 18')) return ['age', 'under'];
  const ids = ['age', 'country', 'matches'];
  if (!is('matches', 'None')) ids.push('stadiums');
  ids.push('travelled');
  const travelled = !is('travelled', 'No');
  if (!travelled) ids.push('local');
  if (!travelled && is('local', 'No')) return [...ids, 'whynot', 'email'];
  ids.push('found', 'hardest', 'booked');
  if (travelled) ids.push('spend');
  ids.push('app');
  if (!answers.app || (answers.app.value && !is('app', 'None'))) ids.push('best', 'missing');
  return [...ids, 'email'];
}

function wording(id) {
  const text = Q[id][lang];
  return (Array.isArray(text) ? text[answers.travelled?.value === 'No' ? 1 : 0] : text).replace('{app}', () => answers.app?.value);
}

function payload() {
  const data = new URLSearchParams({ fvv: '1', pageHistory: '0' });
  for (const id of path()) {
    const a = answers[id], key = 'entry.' + ENTRY[id];
    if (!a) continue;
    for (const value of a.values || (a.value && !a.other ? [a.value] : [])) data.append(key, value);
    if (a.other) {
      data.append(key, '__other_option__');
      data.set(key + '.other_option_response', a.values ? a.other : a.value);
    }
    if (a.use) data.set('entry.' + ENTRY.use, a.use);
  }
  return data;
}

// Tidy what people type under "Other", so that it follows the right path.
const TIDY = {
  country: [/^(u\.?k\.?|gb|(the )?united kingdom|(great )?britain|england|scotland|wales|northern ireland|birleşik krallık|ingiltere|i̇ngiltere|iskoçya|i̇skoçya|galler|kuzey irlanda)$/, 'UK'],
  app: [/^(none|no|nope|nothing|no app|n\/a|-+|yok|hiç|hiçbiri|hayır)$/, 'None'],
};
function typed(id, text) {
  const [pattern, value] = TIDY[id] || [];
  return pattern?.test(text.toLocaleLowerCase('en')) || pattern?.test(text.toLocaleLowerCase('tr')) ? { value } : { value: text, other: true };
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
  // A different app needs its own comments.
  if (id === 'app' && answers.app?.value !== answer.value) for (const about of ['best', 'missing']) delete answers[about];
  answers[id] = answer;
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


function textForm(id, { label, button, check, value = '', placeholder = '', long }) {
  const input = $(long ? 'textarea' : 'input', { value, placeholder, maxLength: long ? 500 : Q[id].max || 150, autocomplete: id === 'country' ? 'country-name' : 'off' });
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

// Last step: one email, separate permissions. The draw tick shows only while the draw is on offer.
function emailForm(saved, draw) {
  const input = $('input', { type: 'email', value: saved?.value || '', placeholder: 'name@example.com', maxLength: 150, autocomplete: 'email' });
  const tick = (use, ...text) => {
    const box = $('input', { type: 'checkbox', checked: !!saved?.use?.includes(use), onchange: update });
    return { use, box, row: $('label', { className: 'tick' }, box, $('span', {}, ...text)) };
  };
  const ticks = [
    ...(draw ? [tick('Draw', T.enter, termsLink(T.termsLink), '.')] : []),
    tick('Chat', T.chat),
    tick('App', T.app),
  ];
  const field = $('label', { className: 'field' }, $('b', { textContent: T.email }), input, $('span', { className: 'hint', textContent: T.emailUse }));
  const error = $('p', { className: 'error', role: 'alert' });
  const submit = $('button', { className: 'primary' });
  const form = $('form', { noValidate: true }, ...ticks.map(t => t.row));
  if (draw) form.append($('p', { className: 'hint', textContent: T.free }));
  form.append(field, error, submit);
  const use = () => ticks.filter(t => t.box.checked).map(t => t.use).join(' + ');
  // The email box appears once there is something to use it for; the button says what it will do.
  function update() {
    field.hidden = !use();
    error.textContent = '';
    submit.textContent = !draw ? UI.send : ticks[0].box.checked ? T.sendIn : T.sendOut;
  }
  update();
  form.onsubmit = e => {
    e.preventDefault();
    const value = input.value.trim();
    error.textContent = !use() ? '' : !value ? T.needEmail : !EMAIL_OK.test(value) ? T.badEmail : '';
    if (error.textContent) return input.focus();
    if (use()) answers.email = { value, use: use() }; else delete answers.email;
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
  const label = button.textContent;
  button.disabled = true;
  button.textContent = UI.sending;
  try {
    // Google doesn't let other sites read the reply, so only a network failure shows up here.
    if (FORM) await fetch(FORM, { method: 'POST', mode: 'no-cors', body: payload() });
  } catch {
    button.disabled = false;
    button.textContent = label;
    error.textContent = UI.failed;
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
  card.append($('p', { className: 'hint', textContent: FORM ? UI.done : UI.preview }));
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
  // word joiners keep "kick-off" and the like on one line
  const title = $('h2', { textContent: Q[id][lang] ? wording(id).replaceAll('-', '\u2060-\u2060') : '', tabIndex: -1 });
  const parts = [title];
  const draw = drawOn();
  if (q.type === 'many') parts.push($('p', { className: 'hint', textContent: MANY_HINT }));
  const skip = () => $('button', { type: 'button', className: 'text', textContent: UI.skip, onclick: () => save(id, {}) });

  if (q.type === 'end') {
    title.textContent = UI.underTitle;
    parts.push($('p', { className: 'hint', textContent: UI.under }));
  } else if (q.type === 'email') {
    title.textContent = draw ? T.title : T.stayTitle;
    parts.push($('p', { className: 'hint', textContent: T.hint }), emailForm(saved, draw));
  } else if (q.type === 'text') {
    const form = textForm(id, { label: wording(id), button: UI.next, value: saved?.value, long: true, check: t => !t && UI.needText });
    form.done = text => save(id, { value: text });
    parts.push(form, skip());
  } else if (q.type === 'many') {
    const chosen = new Set(saved?.values);
    const list = $('div', { className: 'options' });
    const toggle = (label, on, flip) => {
      const b = $('button', { type: 'button', className: 'option', textContent: label });
      b.setAttribute('aria-pressed', on);
      b.onclick = () => {
        const now = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', now);
        flip(now);
      };
      list.append(b);
    };
    for (const [value, tr] of q.options)
      toggle(lang === 'tr' && tr || value, chosen.has(value), on => on ? chosen.add(value) : chosen.delete(value));
    let other = !!saved?.other;
    const form = textForm(id, { label: UI.otherLabel, placeholder: UI.otherLabel, button: UI.next, value: saved?.other || '',
      check: t => other && !t ? UI.needText : !other && !chosen.size && UI.needPick });
    const input = form.querySelector('input');
    input.hidden = !other;
    toggle(UI.other, other, on => {
      other = on;
      input.hidden = !on;
      if (on) input.focus();
    });
    form.done = text => save(id, { values: q.options.map(o => o[0]).filter(v => chosen.has(v)), other: other ? text : '' });
    // The list sits inside the form, so that Next can stay in view while it scrolls.
    form.className = 'many';
    form.prepend(list);
    form.append($('div', { className: 'stick' }, form.querySelector('.error'), form.querySelector('.primary')));
    parts.push(form);
  } else {
    let picked = false;
    const list = $('div', { className: q.two ? 'options two' : 'options' });
    const press = b => list.querySelectorAll('.option').forEach(o => o.setAttribute('aria-pressed', o === b));
    const option = (label, pressed, onclick) => {
      const b = $('button', { type: 'button', className: 'option', textContent: label, onclick });
      b.setAttribute('aria-pressed', pressed);
      list.append(b);
      return b;
    };
    for (const [value, tr] of q.options) {
      const b = option(lang === 'tr' && tr || value, saved?.value === value && !saved.other, e => {
        if (picked || e.detail > 1) return; // a double click must not answer the next question too
        picked = true;
        press(e.currentTarget);
        setTimeout(() => save(id, { value }), calm ? 0 : 320); // let the ball roll in
      });
      if (q.flags) b.insertAdjacentHTML('afterbegin', `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[value]}</svg>`);
    }
    parts.push(list);
    if (q.other) {
      const form = textForm(id, { label: UI.otherLabel, placeholder: UI.otherLabel, button: UI.next, value: saved?.other ? saved.value : '', check: t => !t && UI.needText });
      form.done = text => save(id, typed(id, text));
      form.hidden = !saved?.other;
      const b = option(UI.other, !!saved?.other, () => {
        if (picked) return;
        press(b);
        form.hidden = false;
        form.querySelector('input').focus();
      });
      parts.push(form);
    }
    if (q.optional) parts.push(skip());
  }

  card.replaceChildren(...parts);
  intro.hidden = at > 0;
  backBtn.hidden = at === 0;
  tag.hidden = !draw || at === 0 || q.type === 'end'; // the first screen has the full ticket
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
