// Football & Travel Survey.
// Answers go to the existing Google Form, so they land in the same private sheet
// as the earlier ones. Both languages send the form's own English option text.
// If a question or option changes in the Google Form, change it here too:
// Google silently drops a submission whose options don't match.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScqGQQNbB5Rkv0N7ngOa4rutdJPMOLnoxb7qHhuca5wXfkFIw/formResponse';
const lang = document.documentElement.lang === 'tr' ? 'tr' : 'en';

const UI = {
  en: { next: 'Next', back: 'Back', skip: 'Skip', other: 'Other', otherLabel: 'Your answer', send: 'Send answers', sending: 'Sending…',
    needText: 'Please type an answer.', badEmail: 'That email address doesn’t look right. Check it, or leave it empty.',
    failed: 'Your answers weren’t sent. Check your connection and try again.',
    thanks: 'Thank you for taking part!', done: 'Your answers have been sent. You can close this page.' },
  tr: { next: 'İleri', back: 'Geri', skip: 'Geç', other: 'Diğer', otherLabel: 'Cevabınız', send: 'Cevapları gönder', sending: 'Gönderiliyor…',
    needText: 'Lütfen bir cevap yazın.', badEmail: 'E-posta adresi doğru görünmüyor. Kontrol edin ya da boş bırakın.',
    failed: 'Cevaplarınız gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
    thanks: 'Katıldığınız için teşekkürler!', done: 'Cevaplarınız gönderildi. Bu sayfayı kapatabilirsiniz.' },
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
  }
  return data;
}

const $ = (tag, props = {}, ...kids) => {
  const el = Object.assign(document.createElement(tag), props);
  el.append(...kids);
  return el;
};
const main = document.querySelector('main');
const backBtn = document.getElementById('back');
const intro = [...main.children];
backBtn.textContent = UI.back;
backBtn.onclick = () => { at--; render(true); };

function save(id, answer) {
  if (answer) answers[id] = answer; else delete answers[id];
  at++;
  render(true);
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

async function send(button, error) {
  button.disabled = true;
  button.textContent = UI.sending;
  try {
    // Google doesn't let other sites read the reply, so only a network failure shows up here.
    await fetch(FORM, { method: 'POST', mode: 'no-cors', body: payload() });
  } catch {
    button.disabled = false;
    button.textContent = UI.send;
    error.textContent = UI.failed;
    return;
  }
  document.querySelector('.track i').style.left = '100%';
  backBtn.hidden = true;
  document.querySelector('.lang').hidden = true;
  const title = $('h1', { textContent: UI.thanks, tabIndex: -1 });
  main.replaceChildren(title, $('p', { className: 'hint', textContent: UI.done }));
  title.focus();
}

function render(focus) {
  const ids = path(), id = ids[at], q = Q[id], saved = answers[id];
  const title = $('h2', { textContent: q[lang], tabIndex: -1 });
  const parts = [title];
  if (q.hint) parts.push($('p', { className: 'hint', textContent: HINT }));

  if (q.type === 'email') {
    parts.push($('p', { className: 'hint', textContent: EMAIL_HINT }));
    const form = textForm(id, { label: lang === 'tr' ? 'E-posta' : 'Email', type: 'email', placeholder: 'name@example.com', button: UI.send, value: saved?.value,
      check: t => t && !EMAIL_OK.test(t) && UI.badEmail });
    form.done = (text, button, error) => {
      if (text) answers[id] = { value: text }; else delete answers[id];
      send(button, error);
    };
    parts.push(form);
  } else if (q.type === 'text') {
    const form = textForm(id, { label: q[lang], button: UI.next, value: saved?.value, check: t => !t && UI.needText });
    form.done = text => save(id, { value: text });
    parts.push(form);
  } else {
    const list = $('div', { className: 'options' });
    const option = (label, pressed, onclick) => {
      const b = $('button', { type: 'button', className: 'option', textContent: label, onclick });
      b.setAttribute('aria-pressed', pressed);
      list.append(b);
      return b;
    };
    for (const [value, tr] of q.options)
      option(lang === 'tr' && tr || value, saved?.value === value && !saved.other, e => {
        if (e.detail < 2) save(id, { value }); // a double click must not answer the next question too
      });
    parts.push(list);
    if (q.other) {
      const form = textForm(id, { label: UI.otherLabel, placeholder: UI.otherLabel, button: UI.next, value: saved?.other ? saved.value : '', check: t => !t && UI.needText });
      form.done = text => save(id, { value: text, other: true });
      form.hidden = !saved?.other;
      const b = option(UI.other, !!saved?.other, () => {
        list.querySelectorAll('.option').forEach(o => o.setAttribute('aria-pressed', o === b));
        form.hidden = false;
        form.querySelector('input').focus();
      });
      parts.push(form);
    }
    if (q.optional) parts.push($('button', { type: 'button', className: 'text', textContent: UI.skip, onclick: () => save(id) }));
  }

  main.replaceChildren(...(at === 0 ? intro : []), ...parts);
  backBtn.hidden = at === 0;
  document.querySelector('.track i').style.left = (at / ids.length * 100) + '%';
  if (focus) { scrollTo(0, 0); title.focus(); }
}
render(false);
