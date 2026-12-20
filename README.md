# Портфолио [ИМЯ]

```
portfolio/
├── index.html   # разметка (французский текст по умолчанию)
├── style.css
├── script.js    # переводы FR/RU/EN/IT, меню, чат (демо-режим)
└── README.md
```

## Открыть локально
Дважды щёлкните `index.html` или запустите в папке `python -m http.server 8000` и откройте http://localhost:8000.

## Заменить плейсхолдеры
Найдите и замените во **всех** файлах (поиск по папке):
- `[ИМЯ]` — `index.html` (бренд, `<title>`, футер) и `script.js` (футер в переводах RU/EN/IT);
- `[EMAIL]` — `index.html`, в `href="mailto:..."` и в тексте ссылки;
- `[ТЕЛЕФОН]` — `index.html`, в `href="tel:+33..."` (формат с кодом страны) и в тексте.

Скриншот: положите файл в `images/barbershop.png` и замените блок `<div class="shot">` в `index.html` на `<img>` (подсказка в комментарии). Демо-сайт барбершопа открывается, но он на русском, с ценами в рублях и вымышленными данными — на странице это честно указано. Для французских клиентов лучше сделать французскую версию.

## GitHub Pages
1. Создайте репозиторий, загрузите файлы в корень (`index.html` в корне).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
3. Через минуту сайт будет на `https://<логин>.github.io/<репозиторий>/`.

## Чат: демо-режим и настоящий ИИ
Сейчас чат — **демо**: он отвечает заранее заданными текстами сайта, ИИ не подключён (это написано в интерфейсе). Ничего не сохраняется и не отправляется. В `localStorage` хранится только выбранный язык.

Чтобы подключить настоящий ИИ безопасно:
1. GitHub Pages — статический хостинг, ключ там не спрятать. Нужен отдельный serverless-endpoint (Vercel, Netlify, Cloudflare Workers и т. п.) — **его ещё нужно создать, сейчас его нет**.
2. API-ключ храните только в переменной окружения сервера, никогда в HTML/CSS/JS.
3. В endpoint передавайте модели только факты с сайта (услуги, цены, процесс), ограничьте длину сообщений и частоту запросов, разрешите CORS только для вашего домена.
4. Укажите URL в `CHAT_ENDPOINT` (`script.js`); endpoint принимает `{message, lang}` и возвращает `{reply}`.
5. Обновите текст `ch_n` на всех языках: он сейчас говорит «ИИ не подключён», а также честно опишите, что происходит с сообщениями (логи, хранение), и проверьте требования GDPR.

Пример endpoint (Node, `api/chat.js`):
```js
export default async function handler(req, res) {
  const { message = "" } = req.body || {};
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: "claude-haiku-5-5", max_tokens: 400,
      system: "Answer only from these site facts: <услуги, цены, процесс>. If unknown, say so. You are an AI assistant.",
      messages: [{ role: "user", content: String(message).slice(0, 500) }] })
  });
  const d = await r.json();
  res.json({ reply: d.content?.[0]?.text });
}
```
