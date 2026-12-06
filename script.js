const dialog = document.querySelector('#case-dialog');
document.querySelector('#open-case').addEventListener('click', () => dialog.showModal());

const isLocalPreview = location.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
document.querySelector('#case-preview').hidden = !isLocalPreview;

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const brief = document.querySelector('#brief');
const idea = document.querySelector('#idea');
const result = document.querySelector('#brief-result');
const briefText = document.querySelector('#brief-text');
const copyStatus = document.querySelector('#copy-status');
const telegramBrief = document.querySelector('#telegram-brief');
const telegramHint = document.querySelector('#telegram-hint');
const telegramUsername = brief.dataset.telegramUsername.trim().replace(/^@/, '');
const hasTelegramRecipient = /^[a-zA-Z0-9_]{5,32}$/.test(telegramUsername);

brief.hidden = false;
idea.addEventListener('input', () => idea.setCustomValidity(''));

brief.addEventListener('input', (event) => {
  if (event.target.name) result.hidden = true;
});

brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const description = idea.value.trim();
  if (!description) {
    idea.setCustomValidity('Коротко опишите идею проекта.');
    idea.reportValidity();
    return;
  }

  const fields = new FormData(brief);
  const budget = fields.get('budget').trim();
  const timeline = fields.get('timeline').trim();
  const lines = [
    'Здравствуйте! Хочу обсудить проект.',
    '',
    `Тип проекта: ${fields.get('kind')}`,
    `Задача: ${description}`,
  ];
  if (budget) lines.push(`Бюджет: ${budget}`);
  if (timeline) lines.push(`Желаемые сроки: ${timeline}`);
  lines.push('', `Имя: ${fields.get('customerName').trim()}`, `Контакт для ответа: ${fields.get('customerContact').trim()}`);
  briefText.value = lines.join('\n');

  const telegramUrl = new URL(hasTelegramRecipient ? `https://t.me/${telegramUsername}` : 'https://t.me/share/url');
  if (!hasTelegramRecipient) {
    const pageUrl = new URL(location.href);
    pageUrl.hash = '';
    pageUrl.search = '';
    const isPublicPage = /^https?:$/.test(location.protocol) && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    telegramUrl.searchParams.set('url', isPublicPage ? pageUrl.href : 'https://telegram.org/');
  }
  telegramUrl.searchParams.set('text', briefText.value);
  telegramUrl.search = telegramUrl.search.replaceAll('+', '%20');
  telegramBrief.href = telegramUrl.href;
  telegramHint.textContent = hasTelegramRecipient
    ? 'Telegram откроет чат с черновиком. Проверьте текст и отправьте его.'
    : 'В Telegram выберите чат, проверьте текст и отправьте заявку.';

  copyStatus.textContent = '';
  result.hidden = false;
  briefText.focus();
});

document.querySelector('#copy-brief').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(briefText.value);
    copyStatus.textContent = 'Бриф скопирован.';
  } catch {
    briefText.focus();
    briefText.select();
    copyStatus.textContent = 'Текст выделен. Скопируйте его с клавиатуры или через меню.';
  }
});
