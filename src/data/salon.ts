// Facts from veon/client.json. Nothing here is estimated: a missing price stays a request to call.
export const BOOKING_URL = "https://w.wlaunch.net/i/4328da38-97c8-11f1-be14-499803fd3852/b/432a12d8-97c8-11f1-be14-499803fd3852/r"; // C-001
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=RVPG%2B6Q%20Rudno"; // C-002
export const INSTAGRAM_URL = "https://www.instagram.com/salon__romashka/";
export const PHONE_HREF = "tel:+380964905355";
export const PHONE = "096\u00a0490\u00a053\u00a055";
export const STREET = "вул.\u00a0Володимира Великого,\u00a06а";
export const HOURS = [
  { days: "Пн–Сб", time: "09:00–19:00" },
  { days: "Нд", time: "10:00–16:00" },
];
export const SOON = "Розділ у розробці";

export const NAV = [
  { id: "services", label: "Послуги і ціни" },
  { id: "laser", label: "Лазерна епіляція" },
  { id: "masters", label: "Майстри" },
  { id: "salon", label: "Салон" },
  { id: "faq", label: "Питання" },
  { id: "contacts", label: "Контакти" },
];

export interface Row { name: string; note?: string; time?: string; price?: number; from?: boolean; }
export interface Group {
  id: string;
  name: string;
  /** Colour of the ball; the hair group is a mirror and has none. */
  tone: "accent" | "pink" | "peach" | "white" | "mirror";
  masters?: string[];
  rows: Row[];
}

export const GROUPS: Group[] = [
  {
    id: "laser", name: "Лазерна епіляція", tone: "accent", masters: ["Романія, Христина"],
    rows: [
      { name: "Пахви", time: "20 хв", price: 300, note: "Чоловікам наразі робимо лише цю зону" },
      { name: "Класичне бікіні", time: "30 хв", price: 650 },
      { name: "Глибоке бікіні", time: "30 хв", price: 800 },
      { name: "Лазерне фотоомолодження", note: `Ціну й тривалість уточніть телефоном: ${PHONE}` },
    ],
  },
  {
    id: "nails", name: "Манікюр і педикюр", tone: "pink", masters: ["Романія, Христина, Оксана, Мар’яна, Олена"],
    rows: [
      { name: "Манікюр без покриття", time: "1 год", price: 400 },
      { name: "Манікюр з повним оновленням покриття", time: "2 год", price: 750 },
      { name: "Гігієнічний педикюр", time: "1 год 30 хв", price: 750 },
      { name: "Педикюр з покриттям гель-лаком", time: "2 год", price: 900 },
    ],
  },
  {
    id: "brows", name: "Брови та вії", tone: "peach", masters: ["Брови: Оксана", "Вії: Мар’яна"],
    rows: [
      { name: "Корекція брів", time: "20 хв", price: 200 },
      { name: "Корекція та фарбування брів", time: "30 хв", price: 400 },
      { name: "Нарощення вій «Класика»", time: "2 год", price: 750 },
    ],
  },
  {
    id: "wax", name: "Воскова депіляція", tone: "white",
    rows: [
      { name: "Ноги повністю", time: "1 год", price: 600 },
      { name: "Руки повністю", time: "30 хв", price: 300 },
      { name: "Пахви", time: "15 хв", price: 200 },
    ],
  },
  {
    id: "ears", name: "Проколювання вух", tone: "pink",
    rows: [{ name: "Проколювання вух разом із сережками", time: "30 хв", price: 750 }],
  },
  {
    id: "hair", name: "Перукарські послуги", tone: "mirror",
    rows: [
      { name: "Чоловіча стрижка", time: "30 хв", price: 400, from: true },
      { name: "Жіноча стрижка", note: "Коротке волосся 450 ₴, середнє 500 ₴, довге 600 ₴", time: "1 год", price: 450, from: true },
      { name: "Дитяча стрижка", time: "30 хв", price: 400, from: true },
      { name: "Фарбування волосся", time: "1 год 30 хв", price: 500, from: true },
    ],
  },
];

export const FAQ = [
  { q: "Як записатися?", a: `Лазерну епіляцію, манікюр, педикюр, брови, вії, воскову депіляцію та проколювання вух бронюйте онлайн: час і майстра оберете у формі. На стрижку, укладку та фарбування телефонуйте: ${PHONE}.` },
  { q: "Як скасувати запис?", a: `Попередьте нас щонайменше за 3 години до візиту. Телефон салону: ${PHONE}. Штрафів немає.` },
  { q: "Скільки триває процедура?", a: "Найкоротша в прайсі, воскова депіляція пахв, триває 15 хвилин. Манікюр з повним оновленням покриття, педикюр з гель-лаком і нарощення вій займають 2 години." },
  { q: "Чи стрижете чоловіків і дітей?", a: "Так, чоловіча й дитяча стрижки є в прайсі, кожна триває 30 хвилин. Записуємо на них телефоном." },
  { q: "Чи є де припаркуватися?", a: "Так, біля будівлі можна залишити авто." },
];
