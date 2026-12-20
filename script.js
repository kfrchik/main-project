"use strict";
/* CHAT : MODE DÉMO. Les réponses viennent des textes de ce site, aucune IA n'est connectée.
   Pour une vraie IA : créez votre propre endpoint serveur (voir README), puis mettez son URL ici
   et adaptez le texte "ch_n". NE METTEZ JAMAIS de clé API dans ce fichier. */
const CHAT_ENDPOINT = "";
const PRICES = [150, 300, 120, 250];

const T = {
fr:{ch_hello:"Bonjour ! Je réponds sur les services, les prix et la méthode, d’après les informations de ce site.",ch_fb:"Je n’ai pas cette information sur le site. Voyez la section Contact.",ch_ph:"Votre question…",cl:"Fermer",sd:"Envoyer"},
ru:{skip:"К содержимому",n_s:"Услуги",n_p:"Портфолио",n_h:"Процесс",n_q:"FAQ",n_c:"Контакты",cta:"Написать мне",
h1:"Простые сайты для местных магазинов и бизнеса",
lead:"Я программирую около пяти лет и использую инструменты ИИ. Ищу первые небольшие проекты: сайт-визитка, простой бот или автоматизация. Единственная работа здесь — личный демо-проект.",
btn:"Обсудим ваш проект",mock:"Пример макета, не сайт клиента.",
s_t:"Услуги и стартовые цены",
s_n:"Стартовые цены для первых проектов. Итоговая стоимость зависит от задачи и согласуется до начала работы. Домен, хостинг, API и сторонние платные сервисы не входят в цену.",
from:"от",c1t:"Простой сайт-визитка",c1d:"Одна адаптивная страница: о компании, услуги, контакты и кнопка связи.",
c2t:"Небольшой сайт-визитка",c2d:"Сайт из 3 страниц для магазина или местного специалиста.",
c3t:"Простой бот / автоматизация",c3d:"Команды, ответы на частые вопросы или небольшая автоматизация по заданным правилам (без ИИ).",
c4t:"FAQ-ассистент с ИИ",c4d:"Только стартовая настройка. API, хостинг и внешние сервисы клиент оплачивает отдельно по предварительной договорённости.",
p_t:"Портфолио",p_tag:"Демо · личный проект",
p_d:"Сайт барбершопа, сделанный для практики. Название, адрес и отзывы вымышлены; сайт на русском, цены в рублях. Это не заказ клиента.",
p_shot:"Добавьте скриншот (images/barbershop.png)",p_demo:"Открыть демо",p_gh:"Мой GitHub",
r_t:"Как это работает",r1:"Разговор о вашей задаче",r2:"Согласование объёма и цены",r3:"Создание макета",r4:"Правки",r5:"Передача результата",
q_t:"Частые вопросы",q1:"Какие сроки?",a1:"Уточняются в зависимости от проекта.",q2:"Цена фиксированная?",
a2:"Указаны стартовые цены. Итоговая цена согласуется до начала работы.",q3:"Домен, хостинг, поддержка?",
a3:"Не входят в стартовую цену. Сопровождение после сдачи уточняется в зависимости от проекта.",
c_t:"Контакты",c_x:"Опишите ваш бизнес и задачу — предложу простое решение.",
f:"© 2026 [ИМЯ]. Независимый проект, без компании.",
ch_t:"Помощник сайта",ch_n:"Демо: готовые ответы, ИИ не подключён. Вы общаетесь с автоматическим помощником. Не пишите пароли и банковские данные. Ничего не сохраняется и не отправляется.",
ch_hello:"Здравствуйте! Отвечаю об услугах, ценах и процессе работы — только по данным сайта.",ch_fb:"Этой информации нет на сайте. См. раздел «Контакты».",ch_ph:"Ваш вопрос…",cl:"Закрыть",sd:"Отправить"},
en:{skip:"Skip to content",n_s:"Services",n_p:"Portfolio",n_h:"Process",n_q:"FAQ",n_c:"Contact",cta:"Contact me",
h1:"Simple websites for local businesses",
lead:"I’ve been programming for about five years and use AI tools. I’m looking for my first small projects: a showcase site, a simple bot or automation. The only work shown here is a personal demo project.",
btn:"Let’s talk about your project",mock:"Example layout, not a client site.",
s_t:"Services and starting prices",
s_n:"Starting prices for first projects. The final price depends on the task and is agreed before work begins. Domain, hosting, API and third-party paid services are not included.",
from:"from",c1t:"Simple showcase site",c1d:"One responsive page: about, services, contact and a contact button.",
c2t:"Small showcase site",c2d:"A 3-page site for a shop or local professional.",
c3t:"Simple bot / automation",c3d:"Commands, answers to common questions or small automation following fixed rules (no AI).",
c4t:"AI FAQ assistant",c4d:"Initial setup only. API, hosting and external services are paid separately by the client, agreed in advance.",
p_t:"Portfolio",p_tag:"Demo · personal project",
p_d:"A barbershop site built for practice. Name, address and reviews are fictional; the site is in Russian, with prices in roubles. Not a client order.",
p_shot:"Add a screenshot here (images/barbershop.png)",p_demo:"View the demo",p_gh:"My GitHub",
r_t:"How it works",r1:"Talk about your needs",r2:"Agree on scope and price",r3:"Create a mock-up",r4:"Revisions",r5:"Hand over the result",
q_t:"FAQ",q1:"How long does it take?",a1:"To be confirmed depending on the project.",q2:"Is the price fixed?",
a2:"Listed prices are starting prices. The final price is agreed before work begins.",q3:"Domain, hosting, support?",
a3:"Not included in the starting price. Support after delivery is to be confirmed depending on the project.",
c_t:"Contact",c_x:"Describe your business and what you need, and I’ll suggest a simple solution.",
f:"© 2026 [ИМЯ]. Independent project, no company.",
ch_t:"Site assistant",ch_n:"Demo: preset answers, no AI connected. You are talking to an automated assistant. Don’t write passwords or bank details. Nothing is saved or sent.",
ch_hello:"Hello! I answer questions about services, prices and process, using only this site’s information.",ch_fb:"I don’t have that information on this site. See the Contact section.",ch_ph:"Your question…",cl:"Close",sd:"Send"},
it:{skip:"Vai al contenuto",n_s:"Servizi",n_p:"Portfolio",n_h:"Metodo",n_q:"FAQ",n_c:"Contatti",cta:"Contattami",
h1:"Siti web semplici per le attività locali",
lead:"Programmo da circa cinque anni e uso strumenti di IA. Cerco i primi piccoli progetti: sito vetrina, bot semplice o automazione. L’unico lavoro mostrato qui è un progetto demo personale.",
btn:"Parliamo del tuo progetto",mock:"Esempio di layout, non un sito cliente.",
s_t:"Servizi e prezzi di partenza",
s_n:"Prezzi di partenza per i primi progetti. Il prezzo finale dipende dall’attività e si concorda prima di iniziare. Dominio, hosting, API e servizi a pagamento di terzi non sono inclusi.",
from:"da",c1t:"Sito vetrina semplice",c1d:"Una pagina adattiva: presentazione, servizi, contatti e pulsante di contatto.",
c2t:"Piccolo sito vetrina",c2d:"Sito di 3 pagine per un negozio o un professionista locale.",
c3t:"Bot semplice / automazione",c3d:"Comandi, risposte alle domande frequenti o piccola automazione con regole fisse (senza IA).",
c4t:"Assistente FAQ con IA",c4d:"Solo configurazione iniziale. API, hosting e servizi esterni sono a carico del cliente, da concordare prima.",
p_t:"Portfolio",p_tag:"Demo · progetto personale",
p_d:"Sito per barbiere creato per esercizio. Nome, indirizzo e recensioni sono fittizi; il sito è in russo, con prezzi in rubli. Non è un lavoro per un cliente.",
p_shot:"Aggiungi qui uno screenshot (images/barbershop.png)",p_demo:"Vedi la demo",p_gh:"Il mio GitHub",
r_t:"Come funziona",r1:"Confronto sulle tue esigenze",r2:"Accordo su contenuti e prezzo",r3:"Creazione di un mockup",r4:"Correzioni",r5:"Consegna del risultato",
q_t:"Domande frequenti",q1:"Quali sono i tempi?",a1:"Da confermare in base al progetto.",q2:"Il prezzo è fisso?",
a2:"I prezzi indicati sono di partenza. Il prezzo finale si concorda prima di iniziare.",q3:"Dominio, hosting, assistenza?",
a3:"Non inclusi nel prezzo di partenza. L’assistenza dopo la consegna è da confermare in base al progetto.",
c_t:"Contatti",c_x:"Descrivi la tua attività e ciò che ti serve: proporrò una soluzione semplice.",
f:"© 2026 [ИМЯ]. Progetto indipendente, senza società.",
ch_t:"Assistente del sito",ch_n:"Demo: risposte predefinite, nessuna IA collegata. Stai parlando con un assistente automatico. Non scrivere password o dati bancari. Nulla viene salvato o inviato.",
ch_hello:"Ciao! Rispondo su servizi, prezzi e metodo, usando solo le informazioni di questo sito.",ch_fb:"Non ho questa informazione sul sito. Vedi la sezione Contatti.",ch_ph:"La tua domanda…",cl:"Chiudi",sd:"Invia"}
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$$("[data-i18n]").forEach(e => T.fr[e.dataset.i18n] = e.textContent.trim()); // le français vient du HTML
let lang = "fr";
const t = k => (T[lang] && T[lang][k]) || T.fr[k] || "";

/* Réponses du mode démo : uniquement des textes déjà présents sur le site */
const TOPICS = [
 [/prix|tarif|€|combien|price|cost|much|цен|стоим|сколько|prezz|costo/i, () => PRICES.map((p, i) => `• ${t("c" + (i + 1) + "t")} – ${t("from")} ${p} €`).join("\n") + "\n" + t("s_n")],
 [/délai|delai|durée|quand|time|long|when|срок|долго|когда|tempi|quando|tempo/i, () => t("a1")],
 [/comment|étape|process|how|step|работ|процесс|этап|come|fasi/i, () => [1, 2, 3, 4, 5].map(i => `${i}. ${t("r" + i)}`).join("\n")],
 [/domaine|héberg|heberg|support|domain|host|домен|хостинг|поддерж|dominio|assistenza/i, () => t("a3")],
 [/\bbot\b|\bia\b|\bai\b|\bfaq\b|ии|assistant|ассистент|automat|автомат/i, () => t("c3d") + "\n" + t("c4d")],
 [/contact|mail|tél|\btel\b|phone|связ|почт|телефон|контакт|contatt/i, () => `${t("c_x")}\n${$("#mail").textContent} · ${$("#tel").textContent}`]
];
const reply = q => { const m = TOPICS.find(([re]) => re.test(q)); return m ? m[1]() : t("ch_fb"); };

function add(role, text) {
  const d = document.createElement("div");
  d.className = "m " + role; d.textContent = text;
  $("#log").append(d); $("#log").scrollTop = 1e6;
}
async function send(q) {
  add("u", q);
  if (CHAT_ENDPOINT) { // Mode serveur (à créer vous-même) : la clé API reste côté serveur
    try {
      const r = await fetch(CHAT_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: q, lang }) });
      const d = await r.json(); if (d.reply) return add("b", d.reply);
    } catch (e) { /* repli sur le mode démo */ }
  }
  add("b", reply(q));
}
function chips() {
  $("#chips").replaceChildren(...[["n_s", 0], ["q1", 1], ["n_h", 2], ["n_c", 5]].map(([k, i]) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = t(k);
    b.onclick = () => { add("u", b.textContent); add("b", TOPICS[i][1]()); };
    return b;
  }));
}

function setLang(l) {
  lang = T[l] ? l : "fr";
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(e => e.textContent = t(e.dataset.i18n));
  $$("[data-a]").forEach(e => e.setAttribute("aria-label", t(e.dataset.a)));
  $$("[data-ph]").forEach(e => e.placeholder = t(e.dataset.ph));
  $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === lang)));
  chips();
}

const box = $("#chat"), cbtn = $("#chatBtn");
function toggleChat(open) {
  box.hidden = !open; cbtn.setAttribute("aria-expanded", String(open));
  if (open) { if (!$("#log").children.length) add("b", t("ch_hello")); $("#ci").focus(); } else cbtn.focus();
}
cbtn.onclick = () => toggleChat(box.hidden);
$("#chatX").onclick = () => toggleChat(false);
box.onkeydown = e => { if (e.key === "Escape") toggleChat(false); };
$("#cf").onsubmit = e => { e.preventDefault(); const v = $("#ci").value.trim(); if (v) { $("#ci").value = ""; send(v); } };

const nav = $("#nav"), burger = $("#burger");
burger.onclick = () => burger.setAttribute("aria-expanded", String(nav.classList.toggle("open")));
nav.onclick = e => { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } };
$$(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.l));

let saved = "fr"; try { saved = localStorage.getItem("lang") || "fr"; } catch (e) {}
setLang(saved);
