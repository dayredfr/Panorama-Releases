(() => {
'use strict';
// Derived from settings/catalog.rs and icons.json
const {FACES,COLORS,SITES,NAMES,ICONS,DOCK,WALLS,CITIES,CONDITIONS}={"FACES":[["Циферблат","#79eaff","#ff735a"],["Перекидные","#ffbc71","#ff7448"],["Орбита","#5feede","#898aff"],["Вертикаль","#cbadff","#ff7fc4"],["Электроника","#60f4e3","#4da6ff"],["Календарь","#ff956d","#ff556b"],["Дуэт","#5beed2","#789fff"],["Матрица","#ffb96a","#ff6c48"],["Горизонт","#8cc5ff","#ffbf70"],["Римские","#ffda99","#f08654"],["Отрывной","#ff916c","#fb557c"],["Месяц","#72dffb","#ff897c"],["Неделя","#61f2c6","#68c9ff"],["Плакат","#ffbb77","#fa5586"],["Цикл","#eb9dff","#7782ff"],["Строка","#84ebed","#9499ff"],["Три дня","#97eecb","#66cef8"],["Год","#b0e47d","#ffbb6e"],["Блокнот","#ffcb6e","#fa7d66"],["Номер недели","#84aefa","#b67cf6"],["Стрелка","#72deff","#ff6349"],["Проекция","#52ffe5","#64abff"],["Кольцо","#64a4ff","#e38dff"],["Спорт","#ffd763","#ff5431"],["Электроника","#beff72","#44e9ae"],["Поездка","#6bf2cf","#559cff"],["Дуга","#ffbf53","#fc5161"],["Матрица","#64ebfc","#7f77ff"],["Секции","#7dfaaf","#ffd46d"],["Линейка","#d3acff","#ff946e"],["Линия","#65e8ff","#7a8bff"],["Бирка","#ffc374","#ff7665"],["Табло","#61edc6","#4cafff"],["Метка","#caabff","#857eff"],["Грани","#68d5ff","#e683ff"],["Билет","#ff9480","#ffbe65"],["Прицел","#62f4d0","#54a9fc"],["Лента","#ffe191","#f98f67"],["Значок","#94dfff","#def7ff"],["Капсула","#b6fb89","#91ceff"],["Контур","#6dfae2","#699aff"],["Винил","#ff8a45","#ffce7e"],["Кассета","#fc5188","#ffab48"],["Обложка","#6fbbff","#bf8eff"],["Капсула","#47ead5","#35b6fc"],["Студия","#c2ee68","#57ef9a"],["Снимок","#ffb67f","#fc7da6"],["Панорама","#80afff","#6efce0"],["Стерео","#ffe682","#fa8b39"],["Орбита","#dd94ff","#779bff"]],"COLORS":[["#58dcff","#070e19","#15324a","#102638","#101b2b"],["#ffb37a","#221224","#6e3041","#713249","#26182d"],["#f2f5ff","#090a0d","#282e35","#292d34","#111318"],["#57efc2","#05181c","#12463f","#114d43","#0c2027"],["#d5a9ff","#0e0c21","#37265d","#47356e","#16142f"],["#43e6e4","#041824","#0a4b68","#114151","#081e29"],["#ff658d","#210b1c","#6c1329","#491427","#220914"],["#ffd47f","#17100b","#794523","#563621","#231810"]],"SITES":["Яндекс Карты","YouTube","Кинопоиск","Google Карты","2ГИС","VK Видео"],"NAMES":["Яндекс Навигатор","Музыка","Часы","Дата","Скорость","Поездка","Громкость","Меню","Настройки","Свой текст","Приложение","Приборы","Время в движении","Курс GPS","Высота GPS","Часы Pro","Бортовой экран","Яркость и звук","G-сенсор","Мировое время","Давление шин · TPMS","Музыка · Неон","Погода","Стопка","Погода Pro","Статистика поездки","Компас","Спутники GPS","Интернет","Система","Быстрые действия","Мультикнопка","HUD","Sport","Маршрутный компьютер","Парковка","Осадки","Скорость сети","Напряжение","OBD-II","Календарь","Избранные контакты"],"ICONS":["navigation","music-2","clock","calendar","gauge","route","volume-2","layout-grid","settings","type","app-window","panels-top-left","timer","compass","mountain","clock","car-front","sun","activity","globe","circle-gauge","disc-3","cloud-sun","layers","cloud-sun","route","compass","satellite","wifi","cpu","map-pin","mouse-pointer-click","gauge","activity","route","circle-parking","cloud-rain","arrow-down-up","battery-charging","cpu","calendar-days","contact"],"DOCK":["Карты","Музыка","Телефон","Радио","Авто","Звук","Меню","Трасса / карта","Добавить","Эквалайзер","Настройки","Домашний экран","Доступ к музыке"],"WALLS":["Градиент","Сияние","Орбита","Шёлк","Закат","Сетка","Цвет","Фото","Полюс","Неон","Графит","Горизонт","Импульс","Портал","Затмение","Туннель","Север","Отражение","Рассвет","Сфера","Скорость"],"CITIES":["Как в Android","Калининград","Москва","Самара","Екатеринбург","Омск","Новосибирск","Иркутск","Якутск","Владивосток","Лондон","Дубай","Пекин","Токио","Нью-Йорк"],"CONDITIONS":["Всегда","В пути","На стоянке","Идёт маршрут","Играет музыка","Музыка на паузе","Есть позиция GPS","Нет позиции GPS","По часам","Ночная тема","Дневная тема","Включён Wi-Fi","Включён Bluetooth","Осадки"]};
/*ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
*/
const ICON={"navigation":"<polygon points=\"3 11 22 2 13 21 11 13 3 11\"/>","music-2":"<circle cx=\"8\" cy=\"18\" r=\"4\"/><path d=\"M12 18V2l7 4\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>","route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","volume-2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","settings":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","type":"<polyline points=\"4 7 4 4 20 4 20 7\"/><line x1=\"9\" x2=\"15\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"12\" y1=\"4\" y2=\"20\"/>","app-window":"<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M10 4v4\"/><path d=\"M2 8h20\"/><path d=\"M6 4v4\"/>","panels-top-left":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","compass":"<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>","car-front":"<path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","circle-gauge":"<path d=\"M15.6 2.7a10 10 0 1 0 5.7 5.7\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M13.4 10.6 19 5\"/>","disc-3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M6 12c0-1.7.7-3.2 1.8-4.2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M18 12c0 1.7-.7 3.2-1.8 4.2\"/>","cloud-sun":"<path d=\"M12 2v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"M20 12h2\"/><path d=\"m19.07 4.93-1.41 1.41\"/><path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/><path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\"/>","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","satellite":"<path d=\"M13 7 9 3 5 7l4 4\"/><path d=\"m17 11 4 4-4 4-4-4\"/><path d=\"m8 12 4 4 6-6-4-4Z\"/><path d=\"m16 8 3-3\"/><path d=\"M9 21a6 6 0 0 0-6-6\"/>","wifi":"<path d=\"M12 20h.01\"/><path d=\"M2 8.82a15 15 0 0 1 20 0\"/><path d=\"M5 12.859a10 10 0 0 1 14 0\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/>","cpu":"<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\"/><rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\"/><path d=\"M15 2v2\"/><path d=\"M15 20v2\"/><path d=\"M2 15h2\"/><path d=\"M2 9h2\"/><path d=\"M20 15h2\"/><path d=\"M20 9h2\"/><path d=\"M9 2v2\"/><path d=\"M9 20v2\"/>","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","mouse-pointer-click":"<path d=\"M14 4.1 12 6\"/><path d=\"m5.1 8-2.9-.8\"/><path d=\"m6 12-1.9 2\"/><path d=\"M7.2 2.2 8 5.1\"/><path d=\"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z\"/>","circle-parking":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>","cloud-rain":"<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>","arrow-down-up":"<path d=\"m3 16 4 4 4-4\"/><path d=\"M7 20V4\"/><path d=\"m21 8-4-4-4 4\"/><path d=\"M17 4v16\"/>","battery-charging":"<path d=\"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2\"/><path d=\"M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1\"/><path d=\"m11 7-3 5h4l-3 5\"/><line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\"/>","calendar-days":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","contact":"<path d=\"M16 2v2\"/><path d=\"M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2\"/><path d=\"M8 2v2\"/><circle cx=\"12\" cy=\"11\" r=\"3\"/><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/>","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\"/>","radio":"<path d=\"M4.9 19.1C1 15.2 1 8.8 4.9 4.9\"/><path d=\"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5\"/><path d=\"M19.1 4.9C23 8.8 23 15.1 19.1 19\"/>","sliders-vertical":"<line x1=\"4\" x2=\"4\" y1=\"21\" y2=\"14\"/><line x1=\"4\" x2=\"4\" y1=\"10\" y2=\"3\"/><line x1=\"12\" x2=\"12\" y1=\"21\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"3\"/><line x1=\"20\" x2=\"20\" y1=\"21\" y2=\"16\"/><line x1=\"20\" x2=\"20\" y1=\"12\" y2=\"3\"/><line x1=\"2\" x2=\"6\" y1=\"14\" y2=\"14\"/><line x1=\"10\" x2=\"14\" y1=\"8\" y2=\"8\"/><line x1=\"18\" x2=\"22\" y1=\"16\" y2=\"16\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>","camera":"<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/>","bluetooth":"<path d=\"m7 7 10 10-5 5V2l5 5L7 17\"/>","heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","undo-2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","redo-2":"<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>","plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","grip-horizontal":"<circle cx=\"12\" cy=\"9\" r=\"1\"/><circle cx=\"19\" cy=\"9\" r=\"1\"/><circle cx=\"5\" cy=\"9\" r=\"1\"/><circle cx=\"12\" cy=\"15\" r=\"1\"/><circle cx=\"19\" cy=\"15\" r=\"1\"/><circle cx=\"5\" cy=\"15\" r=\"1\"/>","arrow-down":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","arrow-up":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","chevron-down":"<path d=\"m6 9 6 6 6-6\"/>","trash-2":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","settings-2":"<path d=\"M20 7h-9\"/><path d=\"M14 17H5\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><circle cx=\"7\" cy=\"7\" r=\"3\"/>","navigation-2":"<polygon points=\"12 2 19 21 12 17 5 21 12 2\"/>","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>","palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","grid-2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","sparkle":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","skip-forward":"<polygon points=\"5 4 15 12 5 20 5 4\"/><line x1=\"19\" x2=\"19\" y1=\"5\" y2=\"19\"/>","skip-back":"<polygon points=\"19 20 9 12 19 4 19 20\"/><line x1=\"5\" x2=\"5\" y1=\"19\" y2=\"5\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","parking-circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>","panel-bottom":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 15h18\"/>","move-diagonal":"<path d=\"M11 19H5v-6\"/><path d=\"M13 5h6v6\"/><path d=\"M19 5 5 19\"/>","maximize-2":"<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","paintbrush":"<path d=\"m14.622 17.897-10.68-2.913\"/><path d=\"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z\"/><path d=\"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15\"/>"};

const D=window.STUDIO_DEFAULTS;
const $=id=>document.getElementById('st-'+id);
const defaults={ ...D.initial, themePeriod:'Авто', systemNight33:false, separateNight:false,
  nightWallType:'Градиент',nightStartColor:'#091328',nightEndColor:'#140d21',nightButtons:'#ffba87',
  nightGlass:true,nightClear:40,nightPanel:'#141c2e',parkQuick:true,transition31:true };
const board=$('board'), panel=$('panel'), root=document.getElementById('studio');
const clamp=(n,min,max)=>Math.min(max,Math.max(min,Number(n)||0));
const clone=o=>JSON.parse(JSON.stringify(o));
const color=(v,alt='#ffffff')=>/^#[0-9a-f]{6}$/i.test(v)?v:alt;
const alpha=(v,n)=>color(v)+Math.round(clamp(n,0,100)*2.55).toString(16).padStart(2,'0');
const pct=n=>n+'%';
const node=(tag,parent,cls,label)=>{
  const el=document.createElement(tag);
  if (cls) el.className='st-'+cls;
  if (label!=null) el.textContent=label;
  if(parent) parent.append(el);
  return el;
};
const div=(p,c,t)=>node('div',p,c,t);
function icon(p,id){
  const el=document.createElementNS('http://www.w3.org/2000/svg','svg');
  el.setAttribute('viewBox','0 0 24 24');
  el.setAttribute('aria-hidden','true');
  // Only paths from the static Lucide catalog above are allowed here.
  el.innerHTML=Object.prototype.hasOwnProperty.call(ICON,id)?ICON[id]:ICON.star;
  p.append(el);return el;
}
function button(p,title,fn,id,cls,iconOnly=false){
  const b=node('button',p,cls);b.type='button';b.onclick=fn;
  if(id)icon(b,id);
  if(iconOnly)b.setAttribute('aria-label',title);else b.append(title);
  return b;
}
const note=(p,t)=>node('p',p,'note',t);
const row=p=>div(p,'row');
let L,opts,tab,selected,variant,drag,history,index,photo,photoURL,noticeTimer,busy=false,generation=0;
const list=()=>L[variant];
function notify(msg,error=false){
  const n=$('notice');n.textContent=msg;n.hidden=false;n.classList.toggle('st-error',error);
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,error?8500:5200);
}
$('notice').onclick=()=>$('notice').hidden=true;
function modal(title){
  $('modal').hidden=false;$('title').textContent=title;
  const p=$('content');p.replaceChildren();p.scrollTop=0;return p;
}
function close(){$('modal').hidden=true}
$('close').onclick=close;
$('modal').onclick=e=>{if(e.target===$('modal'))close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
for(const [key,id] of Object.entries({undo:'undo-2',redo:'redo-2',mark:'navigation',close:'x'}))icon($(key),id);
const rect=({x,y,w,h})=>({x,y,w,h});
const overlaps=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
const inside=t=>[t.x,t.y,t.w,t.h].every(Number.isInteger)&&t.x>=0&&t.y>=0&&t.w>=2&&t.h>=2&&t.x+t.w<=12&&t.y+t.h<=8;
function validate(c){
  if(!c||c.schema!==1||!Array.isArray(c.links)||!c.links.length||c.links.length>9||
    c.links.some(b=>!b||typeof b.label!=='string'||typeof b.app!=='string')||
    !Array.isArray(c.pages||[])||(c.pages||[]).length>2||!Number.isInteger(c.page??0)||
    c.page<0||c.page>(c.pages||[]).length)throw Error('Некорректная структура макета Panorama.');
  for(const a of [c.tiles,...(c.pages||[]),...[c.driveTiles,c.parkTiles].filter(x=>x?.length)]){
    if(!Array.isArray(a)||!a.length||a.length>24||a.some((t,i)=>!t||!Number.isInteger(t.kind)||!NAMES[t.kind]||!inside(t)||a.slice(0,i).some(o=>overlaps(t,o))))
      throw Error('Проверьте размеры и пересечения виджетов.');
  }
  const str=JSON.stringify(c,(k,v)=>{
    if(['__proto__','constructor','prototype'].includes(k)||typeof v==='string'&&v.length>1024)throw Error('Недопустимое поле макета.');
    return v;
  });
  if(new TextEncoder().encode(str).length>130000)throw Error('Макет слишком большой. Удалите лишние страницы.');
}
function commit(rebuild=false){
  const json=JSON.stringify(L);
  if(history[index]?.json!==json||history[index]?.photo!==photo){
    history.splice(index+1);history.push({json,photo});if(history.length>40)history.shift();index=history.length-1;
  }
  $('undo').disabled=index<1;$('redo').disabled=index>=history.length-1;
  preview();if(rebuild)inspect(true);
}
function setPhoto(file){
  if(photoURL)URL.revokeObjectURL(photoURL);
  photo=file;photoURL=file?URL.createObjectURL(file):null;
}
function navigate(delta){
  if(!history[index+delta])return;
  const state=history[index+=delta];L=JSON.parse(state.json);setPhoto(state.photo);
  if(!L[variant]?.length)variant='tiles';
  selected=Math.min(selected,list().length-1);commit(true);
}
$('undo').onclick=()=>navigate(-1);$('redo').onclick=()=>navigate(1);
window.openStudio=(layout,options={})=>{
  validate(layout);generation++;L=clone(layout);L.pages??=[];L.page??=0;
  opts=options;selected=0;tab=0;variant='tiles';history=[];index=-1;drag=null;
  setPhoto(null);close();root.hidden=false;$('notice').hidden=true;
  $('mode').textContent=({telegram:'Telegram',wifi:'Wi-Fi',file:'Файл'})[opts.mode]||'Редактор';
  $('send').textContent=opts.mode==='file'?'Сохранить':'Отправить';
  $('screen').style.aspectRatio=clamp(opts.width/opts.height||5/3,1,2.6);
  commit();inspect();
};
$('send').onclick=async()=>{
  if(busy)return;
  const b=$('send'),text=b.textContent,g=generation;
  try{
    validate(L);busy=true;b.disabled=true;b.textContent='Отправка…';
    const msg=await window.submitStudio(clone(L),L.wall===7?photo:null);
    if(g===generation)notify(msg||'Макет отправлен');
  }catch(e){notify(e.message||'Не удалось отправить макет',true)}
  finally{busy=false;b.disabled=false;if(g===generation)b.textContent=text}
};
function switchPage(i){
  const pages=[...L.pages];pages.splice(L.page,0,L.tiles);
  L.tiles=pages.splice(i,1)[0];L.pages=pages;L.page=i;variant='tiles';selected=0;tab=0;commit();inspect();
}
function pages(){
  const p=$('pages');p.replaceChildren();
  if(variant!=='tiles'){
    button(p,'← Экраны',()=>switchPage(L.page));
    div(p,'muted',variant==='driveTiles'?'В пути':'Стоянка');
  }else{
    for(let i=0;i<=L.pages.length;i++)button(p,'Экран '+(i+1),()=>switchPage(i),null,i===L.page?'chosen':'');
    if(L.pages.length<2)button(p,'Новый экран',()=>{L.pages.push(clone(L.tiles));switchPage(L.pages.length)},'plus','mini',true);
  }
  button(p,'Виджет',addPicker,'plus','add').disabled=list().length>=24;
}
function drawTile(el,t){
  const k=t.kind;
  if(k===0&&(!t.site||t.site===NAMES[0])){
    const map=div(el,'map');
    div(map,'river');div(map,'route');icon(map,'navigation-2');div(map,'limit','60');
    div(map,'turn','↱  350 м');
    return;
  }
  if(k===1||k===21){
    const face=k===21?t.faceId:-1;
    const left=face<0?'var(--accent)':color(t.rimLeft),right=face<0?left:color(t.rimRight);
    el.style.setProperty('--rim',left);el.style.setProperty('--right',right);
    if(face>=0)el.style.boxShadow='-.22em 0 1.35em '+alpha(t.rimLeft,t.intensity)+', .22em 0 1.35em '+alpha(t.rimRight,t.intensity);
    if(face===4)el.style.borderRadius='3em';
    const player=div(el,'music');player.dataset.face=face;
    const disc=t.showCover&&![0,5].includes(face);
    if(disc){const art=div(player,'album');art.style.setProperty('--cover',clamp(t.coverScale,50,120)/100)}
    const box=div(player,'track');box.style.fontSize=pct(clamp(t.textScale,70,130));
    if(t.showTitle)node('b',box,'','Ночной город');
    if(t.showArtist)node('span',box,'','Panorama');
    if(t.showTimeline){const line=div(box,'timeline');line.style.order=[0,2,-1][D.times.indexOf(t.timePlace)]||0}
    if(t.showKeys){const keys=div(box,'controls');keys.style.fontSize=pct(clamp(t.keyScale,70,115));['skip-back','play','skip-forward'].forEach(id=>icon(keys,id))}
    return;
  }
  const data={2:[t.hour12?'06:24':'18:24',t.showDate?'Вт, 14 мая':''],3:['14','Вторник · май'],4:[t.miles?'46':'74',t.miles?'миль/ч':'км/ч'],5:['127,8','км в пути'],6:['12','Громкость'],9:[t.value,t.label],12:['01:24','В пути'],13:['СЗ','315°'],14:['124 м','Высота'],15:['18:24','Вт, 14 мая'],22:['+24°','Ясно'],24:['+24°','Солнечно'],32:['74','км/ч'],33:['74','км/ч'],38:['14,2 В','Напряжение']}[k];
  if(!data){icon(el,ICONS[k]);div(el,'label',t.target||t.site||NAMES[k]);return}
  const dial=div(el,'dial');dial.dataset.dial=t.dial||0;
  dial.style.fontSize=pct(clamp(t.dialZoom||94,55,100));
  dial.style.fontFamily=({'Моно':'monospace','С засечками':'serif','Узкий':'Arial Narrow, sans-serif'})[t.typeface]||'inherit';
  if(t.dial){dial.style.color=t.useAccent?'var(--accent)':color(t.dialColor);dial.style.textShadow='0 0 .5em '+alpha(t.dialEnd,t.dialGlow)}
  node('b',dial,'',data[0]+(k===2&&t.seconds?':08':''));
  if(data[1]||t.caption)node('span',dial,'',t.caption||data[1]);
}
function preview(){
  const c={...defaults,...L},s=$('screen'),h=$('head'),d=$('dock'),wall=$('wall');
  const unit=(s.clientWidth||360)/360;
  s.style.fontSize=9*unit+'px';s.style.setProperty('--accent',color(c.accent));
  const dark='linear-gradient('+alpha('#000000',c.shade)+','+alpha('#000000',c.shade)+'),';
  const gradient='linear-gradient('+Number(c.angle)+'deg,'+color(c.bg)+','+color(c.end)+')';
  const glow=alpha(c.glow,72);
  let surface=c.wall===6?color(c.bg):gradient;
  if(c.wall===7&&photoURL)surface='url("'+photoURL+'") '+pct(clamp(c.focusX,0,100))+' '+pct(clamp(c.focusY,0,100))+' / '+(c.photoZoom>100?pct(clamp(c.photoZoom,100,230)):'cover')+' no-repeat';
  else if(c.wall!==0&&c.wall!==6)surface='radial-gradient(ellipse at '+(c.wall*37%100)+'% '+(c.wall*61%100)+'%, '+glow+', transparent 75%),'+gradient;
  wall.style.background=dark+surface;
  h.replaceChildren();d.replaceChildren();board.replaceChildren();
  h.hidden=!c.showHeader;d.hidden=!c.bar;
  h.style.height=pct(c.headerHeight);h.style.fontSize=pct(c.headerScale);h.style.flexDirection=c.headerFlip?'row-reverse':'row';
  div(h,'',c.showClock?'18:24':'');const icons=div(h,'status');
  if(c.showSpeed)icons.append('74 км/ч');if(c.showTemp)icons.append('+24°');
  for(const [key,id] of [['showWifi','wifi'],['showBt','bluetooth'],['showGps','map-pin'],['parkQuick','circle-parking'],['showVolume','volume-2'],['showMenu','layout-grid'],['showGear','settings']])if(c[key])icon(icons,id);
  const top=c.showHeader?c.headerHeight:1,vertical=c.edge!=='Снизу',size=c.bar?c.height:0;
  const edge=c.edge==='Справа'?'right':'left';
  Object.assign(board.style,{top:pct(top),bottom:pct(vertical?1:size+1),left:'1%',right:'1%'});
  if(vertical)board.style[edge]=pct(size*.65+1);
  Object.assign(d.style,{left:'auto',right:'auto',bottom:'1%',top:vertical?pct(top):'auto',
    flexDirection:vertical?'column':'row',height:vertical?'auto':pct(c.height),width:vertical?pct(c.height*.6):pct(100-2*c.margin),
    borderRadius:c.round*unit*.4+'px',background:'linear-gradient('+Number(c.dir)+'deg,'+alpha(c.c1,c.alpha)+','+alpha(c.grad?c.c2:c.c1,c.alpha)+')'});
  d.style[edge]=vertical?'.5%':pct(c.margin);
  d.classList.toggle('st-divided',!!c.divider);
  L.links.forEach(item=>{
    const b=div(d,'link');b.style.color=color(c.di);
    icon(b,D.glyphs[D.glyphNames.indexOf(item.icon)]||'app-window').style.width=c.is*.37*unit+'px';
    if(c.labels){const label=div(b,'',item.label);label.style.color=color(c.dt);label.style.fontSize=c.fs*.4*unit+'px'}
  });
  const gap=c.gap*unit*.21;
  list().forEach((raw,i)=>{
    const t={...D.templates[raw.kind],...raw},el=div(board,'tile');el.dataset.i=i;
    const width=board.clientWidth*t.w/12-2*gap,height=board.clientHeight*t.h/8-2*gap;
    Object.assign(el.style,{left:pct(t.x/12*100),top:pct(t.y/8*100),width:pct(t.w/12*100),height:pct(t.h/8*100),padding:gap+'px'});
    const card=div(el,'card');card.classList.toggle('st-wide',width>height*1.35);
    Object.assign(card.style,{fontSize:Math.max(4,Math.min(width*.081,height*.095,unit*13))+'px',color:color(t.ink),borderRadius:t.round*unit*.4+'px'});
    const opacity=t.alpha*(c.glass?1-(t.ownGlass?t.clear??c.clear:c.clear)*.008:1);
    if(!t.noSurface&&!t.frameless)card.style.background='linear-gradient('+Number(t.angle)+'deg,'+alpha(t.from,opacity)+','+alpha(t.to,opacity)+')';
    drawTile(card,t);
    if(i===selected&&tab===0){card.classList.add('st-selected');icon(div(el,'handle'),t.locked?'lock':'move-diagonal')}
  });
  $('hint').textContent=drag?'Размер '+list()[selected].w+' × '+list()[selected].h+'   ·   X '+list()[selected].x+'   Y '+list()[selected].y:'Предпросмотр · Перемещайте виджет пальцем, тяните за угол для изменения размера.';
  if(!drag)pages();
}
if(window.ResizeObserver)new ResizeObserver(()=>{if(L&&!drag)preview()}).observe($('screen'));
else window.addEventListener('resize',()=>{if(L&&!drag)preview()});


// Treat a drag as one edit. Swapping occupied slots keeps every page usable on a full grid.
function fit(a,i,r,swap){
  if(!inside(r)||a[i].locked)return false;
  const hits=a.filter((o,j)=>j!==i&&overlaps(r,o));
  if(!hits.length){Object.assign(a[i],r);return true}
  if(swap){
    const other=hits.find(o=>r.x+r.w/2>=o.x&&r.x+r.w/2<o.x+o.w&&r.y+r.h/2>=o.y&&r.y+r.h/2<o.y+o.h);
    if(!other||other.locked)return false;
    const dst=rect(other);Object.assign(other,rect(a[i]));Object.assign(a[i],dst);return true;
  }
  const shifts=[];
  for(const o of hits){
    if(o.locked)return false;
    const next=rect(o);
    if(o.x>=a[i].x+a[i].w){next.x=r.x+r.w;next.w=o.x+o.w-next.x}
    else if(o.y>=a[i].y+a[i].h){next.y=r.y+r.h;next.h=o.y+o.h-next.y}
    else return false;
    if(!inside(next))return false;
    shifts.push([o,next]);
  }
  for(const [o,v] of shifts)Object.assign(o,v);
  Object.assign(a[i],r);return true;
}
board.onpointerdown=e=>{
  const el=e.target.closest('[data-i]');if(!el||drag||!e.isPrimary||e.button!==0)return;
  e.preventDefault();board.setPointerCapture(e.pointerId);
  tab=0;selected=Number(el.dataset.i);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,resize:!!e.target.closest('.st-handle'),orig:clone(list())};
  preview();
};
board.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const a=clone(drag.orig),r=rect(a[selected]),dx=Math.round((e.clientX-drag.x)*12/board.clientWidth),dy=Math.round((e.clientY-drag.y)*8/board.clientHeight);
  if(drag.resize){r.w=clamp(r.w+dx,2,12-r.x);r.h=clamp(r.h+dy,2,8-r.y)}
  else{r.x=clamp(r.x+dx,0,12-r.w);r.y=clamp(r.y+dy,0,8-r.h)}
  if(fit(a,selected,r,!drag.resize)){L[variant]=a;preview()}
};
board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(e.type==='pointercancel')L[variant]=drag.orig;
  drag=null;commit();inspect();
};
function add(kind){
  const a=list(),t=clone(D.templates[kind]);
  if(kind===0)t.site=NAMES[0];
  let slot;
  for(let h=2;h<=6;h++)for(let w=2;w<=6;w++)for(let y=0;y<=8-h;y++)for(let x=0;x<=12-w;x++){
    const r={x,y,w,h};
    if((!slot||w*h>slot.w*slot.h)&&!a.some(o=>overlaps(o,r)))slot=r;
  }
  if(!slot){
    const target=a.filter(o=>!o.locked&&Math.max(o.w,o.h)>=4).sort((a,b)=>b.w*b.h-a.w*a.h)[0];
    if(!target)return notify('Освободите область 2 × 2 или снимите блокировку виджета.',true);
    slot=rect(target);
    if(target.w>=target.h){target.w=Math.ceil(slot.w/2);slot.x+=target.w;slot.w-=target.w}
    else{target.h=Math.ceil(slot.h/2);slot.y+=target.h;slot.h-=target.h}
  }
  a.push(Object.assign(t,slot));selected=a.length-1;tab=0;close();commit();inspect();
}
function addPicker(){
  const p=modal('Добавить виджет');
  note(p,'Если сетка заполнена, новый виджет займёт половину самого большого свободного от блокировки окна.');
  const wrap=div(p,'picker');NAMES.forEach((name,k)=>button(wrap,name,()=>add(k),ICONS[k]));
}
const tabs=[['Виджеты','layout-grid'],['Панель','panel-bottom'],['Стиль','palette'],['Экраны','layers'],['Ещё','settings-2']];
function inspect(keep=false){
  const scroll=panel.scrollTop,opened=keep?Array.from(panel.querySelectorAll('details[open]'),s=>s.firstChild.textContent):[];
  $('tabs').replaceChildren();panel.replaceChildren();
  tabs.forEach(([title,id],i)=>button($('tabs'),title,()=>{tab=i;preview();inspect()},id,i===tab?'active':''));
  [widgetPanel,dockPanel,themePanel,pagePanel,extraPanel][tab]();
  panel.querySelectorAll('details').forEach(s=>{if(opened.includes(s.firstChild.textContent))s.open=true});
  panel.scrollTop=keep?scroll:0;
}
function group(title,expanded=false){
  const el=node('details',panel);el.open=expanded;
  const head=node('summary',el,'',title);icon(head,'chevron-down');return el;
}
function input(p,title,value,type,change,live){
  const label=node('label',p,'field');node('span',label,'',title);
  const choice=Array.isArray(type),range=choice&&typeof type[0]==='number';
  const field=node(choice&&!range?'select':'input',label);
  if(choice&&!range){
    const options=[...type];if(value&&!options.includes(value))options.push(value);
    for(const name of options)node('option',field,'',name).value=name;
    field.value=value??options[0];
  }else if(range){
    label.classList.add('st-range');
    const out=node('output',label,'',value??type[0]);
    field.type='range';field.min=type[0];field.max=type[1];field.step=1;field.value=value??type[0];
    field.oninput=()=>{out.value=field.value;if(live)live(+field.value)};
  }else{
    field.type=type||'checkbox';
    if(type==='color')field.value=color(value);
    else if(type==='text'){field.value=value??'';field.maxLength=180}
    else field.checked=!!value;
    if(live&&type)field.oninput=()=>live(field.value);
  }
  field.onchange=()=>change(range?+field.value:type?field.value:field.checked);
  return field;
}
function fields(p,items,obj=L,base=defaults){
  for(const [key,title,type] of items){
    const value=obj[key]??base[key];
    input(p,title,value,type,v=>{obj[key]=v;commit()},v=>{obj[key]=v;preview()});
  }
}
const colorField=(k,n)=>[k,n,'color'];
const appList=()=>Array.isArray(opts.apps)?opts.apps.filter(a=>Array.isArray(a)&&typeof a[0]==='string'&&typeof a[1]==='string'):[];
function chooseApp(p,obj,key,bind,choices,title){
  const apps=appList(),names=[...choices,...apps.map(a=>a[0])],values=[...choices.map(()=>'') ,...apps.map(a=>a[1])];
  const labels=names.map((n,i)=>names.indexOf(n)===i?n:n+' · '+(values[i].split('/')[0]||i));
  const i=obj[bind]?values.indexOf(obj[bind]):choices.indexOf(obj[key]);
  if(!apps.length&&!choices.length){note(p,obj[key]||'Список приложений доступен при подключении к магнитоле.');return}
  input(p,title,i>=0?labels[i]:(obj[key]||'Выберите приложение'),labels,v=>{
    const j=labels.indexOf(v);if(j<0)return;obj[key]=(values[j]?'↗ ':'')+names[j];obj[bind]=values[j];
    if(key==='target')obj.site='';
    if(key==='app'){obj.label=names[j];if(values[j])obj.customIcon=false;if(D.glyphNames.includes(names[j])&&!obj.customIcon)obj.icon=names[j]}
    commit(true);
  });
}
function widgetPanel(){
  const a=list(),t=a[selected],k=t.kind,base={...D.templates[k],clear:L.clear??50,blur:L.blur??21,shine:L.shine??45};
  const section=(title,items,expanded=false)=>fields(group(title,expanded),items,t,base);
  const head=row(panel),names=a.map((o,i)=>(i+1)+' · '+NAMES[o.kind]);
  const select=node('select',head,'wide-field');
  select.setAttribute('aria-label','Выбранный виджет');
  names.forEach(n=>node('option',select,'',n));select.selectedIndex=selected;
  select.onchange=()=>{selected=select.selectedIndex;preview();inspect()};
  button(head,'Удалить виджет',()=>{a.splice(selected,1);selected=0;commit();inspect()},'trash-2','delete',true).disabled=a.length<2||t.locked;
  const shape=group('Положение и размер · '+t.w+' × '+t.h,true);
  if(!t.locked){
    const controls=div(shape,'steps');
    for(const [key,title] of [['x','Слева'],['y','Сверху'],['w','Ширина'],['h','Высота']]){
      const wrap=div(controls,'step');node('small',wrap,'',title);
      for(const delta of [-1,1]){
        if(delta===1)node('b',wrap,'',t[key]);
        const next={...rect(t),[key]:t[key]+delta};
        button(wrap,delta<0?'−':'+',()=>{if(fit(a,selected,next,false))commit(true)}).disabled=!fit(clone(a),selected,next,false);
      }
    }
  }
  input(shape,'Закрепить',t.locked,null,v=>{t.locked=v;commit(true)});
  if(k===0)note(panel,'Карта показана схематично. Запуск Навигатора и системные разрешения настраиваются на магнитоле.');
  if(k===21||[2,3,4,5,6,9,12,13,14].includes(k)){
    const neon=k===21,offset=neon?40:k===2?0:k===3?10:k===4?20:30;
    const f=group(neon?'Неоновый плеер':'Циферблат',true),key=neon?'faceId':'dial';
    const variants=FACES.slice(offset,offset+10);if(!neon)variants.unshift(['Обычный',base.dialColor,base.dialEnd]);
    const chips=div(f,'chips');
    variants.forEach(([label,left,right],i)=>{
      const btn=button(chips,label,()=>{
        t[key]=i;
        if(neon){t.rimLeft=left;t.rimRight=right}else{t.dialColor=left;t.dialEnd=right}
        commit(true);
      },null,i===(t[key]||0)?'chosen':'');
      const dot=node('i');dot.style.background='linear-gradient(135deg,'+left+','+right+')';btn.prepend(dot);
    });
    fields(f,neon?[['autoNeon','Цвет по обложке'],colorField('rimLeft','Неон слева'),colorField('rimRight','Неон справа'),['intensity','Свечение',[0,100]],['tilt','Наклон',[0,18]],['showTimes','Время трека']]:
      [['useAccent','Цвет темы'],colorField('dialColor','Начало'),colorField('dialEnd','Конец'),['dialZoom','Масштаб',[55,100]],['dialGlow','Свечение',[0,100]],['typeface','Шрифт',['Стандартный','Узкий','Моно','С засечками']],['caption','Подпись','text'],['frameless','Без рамки']],t,base);
  }
  if(k===1||k===21){
    const source=group('Музыкальное приложение');
    chooseApp(source,t,'target','component',[],'Плеер');
    button(source,'Вернуть Яндекс Музыку',()=>{t.target='';t.component='';commit(true)},'music-2','full');
    section('Плеер',[[ 'deck','Вид',['Обычный','Тёмный Pro','Светлый Pro']],['showCover','Обложка'],['showTitle','Название'],['showArtist','Исполнитель'],['showTimeline','Шкала времени'],['timePlace','Время трека',D.times],['showKeys','Управление'],['albumTint','Цвет окна по обложке'],['albumMix','Насыщенность',[0,100]],['coverScale','Обложка',[50,120]],['textScale','Текст',[70,130]],['keyScale','Кнопки',[70,115]]],k===1);
    section('Прокрутка текста',[['scrollText','Длинные строки'],['scrollSpeed','Скорость',[25,250]],['scrollStart','Пауза до, × 0,1 с',[0,100]],['scrollEnd','Пауза после, × 0,1 с',[0,100]]]);
  }
  if(k===10||k===20){
    const g=group('Приложение',true);
    if(k===10)input(g,'Источник',t.site||'Приложение Android',['Приложение Android',NAMES[0],...SITES],v=>{t.site=v=== 'Приложение Android'?'':v;commit(true)});
    if(!t.site)chooseApp(g,t,'target','component',[],'Приложение');
    if(k===10)fields(g,[['method','Запуск',['Свободное окно','Рядом','На весь экран']]],t,base);
  }
  const tasks=['Нет','Музыка','Карты','Телефон','Громкость','Без звука','Эквалайзер','Wi-Fi','Bluetooth','Настройки','Меню','Следующий трек','Предыдущий трек','Пуск / пауза'];
  const stack=['Нет','Часы','Скорость','Погода','Поездка','Дата','Время в движении','Курс GPS','Высота GPS','Громкость','Приборы'];
  const configs={
    2:[['seconds','Секунды'],['hour12','12 часов'],['showDate','Дата'],['zoneCity','Часовой пояс',CITIES]],
    3:[['zoneCity','Часовой пояс',CITIES],['shortDay','Короткий день недели'],['year','Год'],['sunday','Неделя с воскресенья'],['dateFormat','Формат',['ДД.ММ.ГГГГ','ГГГГ-ММ-ДД','ММ/ДД/ГГГГ']]],
    4:[['miles','Мили'],['gpsLabel','Подпись GPS'],['ceiling','Предел шкалы',[80,320]]],
    9:[['label','Подпись','text'],['value','Значение','text']],
    15:[['face','Вид',['Обычные','С карточками']]],
    16:[['coords','Координаты GPS'],['vehicleFocus','Показатель',['Все','Напряжение','На улице','Топливо','Пробег','Обороты','Скорость','Громкость']]],
    19:[['city','Город 1',CITIES.slice(1)],['other','Город 2',CITIES.slice(1)]],
    23:[...[1,2,3,4].map(i=>['stack'+i,'Слой '+i,i===1?stack.slice(1):stack]),['stackDesign','Вид приборов',[0,10]],['stackAuto','Часы на стоянке, скорость в пути']],
    24:[['hourCount','Часов вперёд',[2,6]]],25:[['tripFocus','Крупно',['Расстояние','Средняя скорость','Максимум']]],
    26:[['bearingRose','Стрелка курса']],27:[['gpsFocus','Крупно',['Видимые','В расчёте','Точность']]],
    28:[['trafficFocus','Скорость',['Суммарно','Загрузка','Отправка']]],29:[['systemFocus','Крупно',['Память','Нагрузка','Температура']]],
    30:[['route0','Дом','text'],['route1','Работа','text'],['place2','Название 1','text'],['route2','Место 1','text'],['place3','Название 2','text'],['route3','Место 2','text']],
    31:[['tapTask','Касание',tasks.slice(1)],['twiceTask','Двойное касание',tasks],['holdTask','Удержание',tasks],['taskHints','Подсказки']],
    32:[['hudMirror','Зеркально'],['hudClock','Часы']],33:[['speedScale','Предел шкалы',[100,300]]],34:[['tripClock','Секунды в пути']],
    39:[['pidFocus','Крупно',['Обороты','Скорость','Температура ОЖ']]],40:[['eventCount','Событий',[1,3]]]
  };
  const config=configs[k===36?24:k===37?28:k];if(config)section(NAMES[k],config,true);
  section('Оформление окна',[['round','Скругление',[0,50]],['noSurface','Без фона'],colorField('from','Начало'),colorField('to','Конец'),colorField('ink','Текст'),['angle','Угол',[0,360]],['alpha','Плотность',[0,100]],['ownGlass','Своё стекло'],['clear','Прозрачность',[0,100]],['blur','Размытие',[0,40]],['shine','Блик',[0,100]]]);
  makerPanel(t);
  section('Когда показывать',[['whenA','Условие',CONDITIONS],['whenJoin','Связь',['И','Или']],['whenB','Дополнительно',['Нет',...CONDITIONS.slice(1)]],['whenFrom','С часа',[0,23]],['whenTo','До часа',[0,23]],['whenElse','Иначе',['Расширить соседей','Оставить место','Часы','Дата','Скорость','Поездка','Музыка','Погода','Курс GPS','Яркость и звук']]]);
}


function makerPanel(t){
  const music=t.kind===1||t.kind===21;
  const g=group('Оформление по элементам');
  input(g,'Настроить элементы',t.mkOn,null,v=>{t.mkOn=v;commit(true)});
  if(!t.mkOn)return;
  input(g,'Профиль',t.mkVariant||'Общий',['Общий','День','Ночь'],v=>{t.mkVariant=v;commit(true)});
  const parts=music?['Окно','Обложка','Название','Исполнитель','Прогресс','Кнопки']:['Окно'];
  if(!music&&![0,10,17,23,30,31,41].includes(t.kind)){
    if(t.dial){parts.push('Циферблат');if(t.caption)parts.push('Подпись');for(let i=1;i<=5;i++)parts.push('Надпись '+i)}
    else for(let i=1;i<=8;i++)parts.push(i+' · Текст');
  }
  let i=Math.max(0,parts.indexOf(t.mkItem));
  if(parts.length>1){
    input(g,'Свободное расположение',t.mkFree,null,v=>{t.mkFree=v;commit(true)});
    input(g,'Элемент',parts[i],parts,v=>{t.mkItem=v;commit(true)});
  }
  const key=(t.mkVariant==='Ночь'?'mkN':'mkD')+i;
  const [x,y,w]=music?(t.w>t.h?[[50,50,100],[5,50,37],[94,16,55],[94,35,55],[94,58,55],[94,91,55]]:[[50,50,100],[50,6,40],[50,49,89],[50,61,89],[50,75,89],[50,95,89]])[i]:[50,50,100];
  const values={a:100,h:0,g:0,c:'#4ddfff',l:'#ffffff',r:'#50d9ff',u:false,angle:90,edges:false,tl:16,tr:16,br:16,bl:16,cond:0,x,y,w};
  try{
    const existing=JSON.parse(t[key]||t['mkD'+i]||'{}');
    for(const k of Object.keys(values))if(typeof existing[k]===typeof values[k])values[k]=existing[k];
  }catch{/* Reset malformed fields to native defaults. */}
  const update=(k,v)=>{values[k]=v;t[key]=JSON.stringify(values);commit(k==='u'||k==='edges')};
  const options=['Всегда','Играет музыка','На паузе','Есть обложка','Есть трек','Стоянка по GPS','В движении','Днём','Ночью','Скрыть'];
  input(g,'Показывать',options[values.cond],options,v=>update('cond',options.indexOf(v)));
  const config=[['a','Непрозрачность',[0,100]],['h','Тень',[0,32]],['g','Свечение',[0,32]],['c','Цвет свечения','color'],['edges','Разные углы']];
  if(t.mkFree&&i>0)config.unshift(['x','По горизонтали',[0,100]],['y','По вертикали',[0,100]],['w','Размер',[12,music?100:180]]);
  if(values.edges)config.push(['tl','Сверху слева',[0,60]],['tr','Сверху справа',[0,60]],['bl','Снизу слева',[0,60]],['br','Снизу справа',[0,60]]);
  if(!music||i===2||i===3){
    config.push(['u','Градиентный текст']);
    if(values.u)config.push(['l','Начало','color'],['r','Конец','color'],['angle','Угол',[0,360]]);
  }
  for(const [k,title,type] of config)input(g,title,values[k],type,v=>update(k,v));
  button(g,'Сбросить элемент',()=>{t[key]='';commit(true)},'undo-2','full');
  note(g,'Детали оформления и видимость элементов проверяйте на экране магнитолы.');
}
function dockPanel(){
  fields(group('Панель запуска',true),[['bar','Показывать панель'],['edge','Положение',D.edges],['dockLook','Стиль',['Обычная','Минимализм','Парящая','Автоскрытие']],['labels','Подписи'],['height','Размер',[12,23]],['margin','Отступ',[0,8]]]);
  const links=group('Кнопки и приложения',true);
  L.links.forEach((link,i)=>{
    const item=node('details',links),head=node('summary',item);
    icon(head,D.glyphs[D.glyphNames.indexOf(link.icon)]||'app-window');node('span',head,'',link.label||link.app);icon(head,'chevron-down');
    chooseApp(item,link,'app','component',DOCK,'Касание');
    chooseApp(item,link,'dockHold','dockHoldComponent',['Нет','Карты','Музыка','Меню','Громкость','Без звука','Обновления','Wi-Fi','Bluetooth','Настройки','Эквалайзер','Радио','Авто','Телефон','Домашний экран','Доступ к музыке'],'Удержание');
    fields(item,[['label','Подпись','text'],['customIcon','Свой значок'],['icon','Значок',D.glyphNames]],link,D.link);
    const line=row(item);
    const move=by=>{L.links.splice(i,1);L.links.splice(i+by,0,link);commit(true)};
    button(line,'Выше',()=>move(-1),'arrow-up').disabled=i===0;
    button(line,'Ниже',()=>move(1),'arrow-down').disabled=i===L.links.length-1;
    button(line,'Удалить',()=>{L.links.splice(i,1);commit(true)},'trash-2','delete',true).disabled=L.links.length<=1;
  });
  button(links,'Добавить кнопку',()=>{L.links.push({...D.link,label:'Меню',icon:'Меню',app:'Меню'});commit(true)},'plus','full').disabled=L.links.length>=9;
  fields(group('Цвета и значки'),[colorField('di','Иконки'),colorField('dt','Текст'),['is','Размер значков',[18,43]],['fs','Размер подписей',[11,20]],['divider','Разделители'],['round','Скругление',[0,70]],['grad','Градиент'],colorField('c1','Начало'),colorField('c2','Конец'),['dir','Угол',[0,360]],['alpha','Плотность',[0,100]],['dockDelay','Скрывать через, с',[2,12]],['dockUnified','Единый стиль'],['smartDock','Умная панель'],['rail','Боковая лента']]);
  fields(group('Верхняя строка'),[['showHeader','Показывать строку'],['headerHeight','Высота',[6,15]],['headerScale','Масштаб',[70,125]],['headerFlip','Поменять стороны'],['showClock','Часы'],['showWifi','Wi-Fi'],['showBt','Bluetooth'],['showGps','GPS'],['showVolume','Громкость'],['showSpeed','Скорость'],['showTemp','Температура'],['showMenu','Меню'],['showGear','Настройки'],['parkQuick','Стоянка']]);
}
function themePanel(){
  const swatches=div(group('Палитра',true),'swatches');
  COLORS.forEach(([accent,bg,end,c1,c2],i)=>{
    const b=button(swatches,['Лёд','Закат','Графит','Мята','Сирень','Лагуна','Рубин','Янтарь'][i],()=>{
      Object.assign(L,{accent,bg,end,c1,c2,di:accent,glow:accent});commit(true);
    },null,accent===L.accent?'chosen':'');
    const mark=node('i');mark.style.background='linear-gradient(130deg,'+accent+','+end+')';b.prepend(mark);
  });
  const wallpaper=group('Обои',true);
  input(wallpaper,'Фон',WALLS[L.wall??1],WALLS,name=>{L.wall=WALLS.indexOf(name);commit(true)});
  button(wallpaper,photo?'Заменить фото':'Выбрать фото',()=>$('photo').click(),'plus','full');
  if(L.wall===7){
    if(!photo)note(wallpaper,'Используется фото с магнитолы. Для нового фона выберите снимок.');
    fields(wallpaper,[['photoZoom','Масштаб',[100,230]],['focusX','По горизонтали',[0,100]],['focusY','По вертикали',[0,100]]]);
  }
  fields(wallpaper,[colorField('accent','Акцент'),colorField('bg','Начало'),colorField('end','Конец'),colorField('glow','Свечение'),['angle','Угол',[0,360]],['shade','Затемнение',[0,95]],['gap','Зазор',[0,13]],['r','Скругление',[0,50]]]);
  fields(group('Жидкое стекло'),[['glass','Включить'],colorField('glassColor','Оттенок'),['wash','Цвет',[0,50]],['clear','Прозрачность',[0,100]],['blur','Размытие',[0,40]],['shine','Блик',[0,100]],['vRefraction','Преломление',[0,100]]]);
  fields(group('Эффекты'),[['vLive','Живой фон',['Нет','Северное сияние','Звёзды','Светлячки']],['vLivePower','Интенсивность',[0,100]],['vAlbum','Палитра обложки'],['lookPalette','Динамический цвет'],['lookFlow','Перелив'],['lookDepth','Глубина'],['lookMotion','Движение'],['lookPower','Сила эффекта',[0,100]],['transition31','Плавные переходы']]);
  fields(group('День и ночь'),[['themePeriod','Время суток',['Авто','День','Ночь']],['systemNight33','Как в Android'],['sunTheme','По солнцу'],['dayMode','Режим',['Как настроено','День','По времени']],['dayStart','Начало дня',[0,23]],['nightStart','Начало ночи',[0,23]],['separateNight','Своя ночная тема'],['nightWallType','Фон',['Градиент','Как днём']],colorField('nightStartColor','Начало'),colorField('nightEndColor','Конец'),colorField('nightButtons','Кнопки'),colorField('nightPanel','Панель'),['nightGlass','Стекло'],['nightClear','Прозрачность',[0,100]],['autoNight','Ночное затемнение'],['warmStart','Ночь · часы',[0,23]],['warmStartMinute','Ночь · минуты',[0,59]],['warmEnd','День · часы',[0,23]],['warmEndMinute','День · минуты',[0,59]],['nightShade','Затемнение',[0,80]],['nightWarm','Теплота',[0,40]],['nightDim','Приглушить неон',[0,100]],colorField('nightColor','Оттенок')]);
}
$('photo').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  const g=generation,url=URL.createObjectURL(file),image=new Image();
  try{
    if(file.size>35*1024*1024)throw Error('Выберите снимок до 35 МБ.');
    const ready=new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(Error('Не удалось открыть снимок. Попробуйте JPEG.'))});
    image.src=url;await ready;
    const scale=Math.min(1,2000/Math.max(image.width,image.height)),canvas=node('canvas');
    canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
    canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
    for(const quality of [.88,.74,.58,.4,.28]){
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
      if(g!==generation)return;
      if(blob&&blob.size<=1024*1024){
        setPhoto(blob);L.wall=7;L.photo=Number(L.photo)||1;commit(true);return;
      }
    }
    throw Error('Фото слишком большое. Выберите другое.');
  }catch(e){notify(e.message,true)}finally{URL.revokeObjectURL(url)}
};
function pagePanel(){
  const g=group('Готовые раскладки',true);
  note(g,'Шаблон заменит окна на выбранном экране. Для возврата нажмите стрелку отмены.');
  const presets=[
    ['Дуэт',[[0,0,0,7,8],[1,7,0,5,8]]],
    ['Навигация',[[0,0,0,8,8],[21,8,0,4,5],[4,8,5,4,3]]],
    ['В дороге',[[2,0,0,3,4],[4,0,4,3,4],[0,3,0,6,8],[21,9,0,3,8]]],
    ['Панорама',[[0,0,0,12,8]]],
    ['Вечер',[[15,0,0,4,5],[22,0,5,4,3],[21,4,0,4,8],[30,8,0,4,4],[17,8,4,4,4]]],
    ['Приборы',[[11,0,0,12,5],[17,0,5,4,3],[25,4,5,4,3],[19,8,5,4,3]]]
  ];
  const wrap=div(g,'presets');
  for(const [name,layout] of presets){
    const b=button(wrap,name,()=>{
      const old=list();
      L[variant]=layout.map(([kind,x,y,w,h])=>({...clone(old.find(t=>t.kind===kind)||D.templates[kind]),kind,x,y,w,h,...(kind===0?{site:NAMES[0]}:{})}));
      selected=0;commit(true);
    });
    const demo=div(null,'demo');b.prepend(demo);
    for(const [kind,x,y,w,h] of layout){const cell=div(demo,'');cell.style.gridArea=[y+1,x+1,y+h+1,x+w+1].join('/');icon(cell,ICONS[kind])}
  }
  fields(g,[['pageSwipe','Перелистывание']]);
  if(variant==='tiles'){
    button(g,'Удалить экран '+(L.page+1),()=>{
      L.page=Math.min(L.page,L.pages.length-1);L.tiles=L.pages.splice(L.page,1)[0];selected=0;
      for(const k of ['driveLayout','parkLayout'])if(/^Экран [123]$/.test(L[k])&&+L[k].slice(-1)>L.pages.length+1)L[k]='Готовая';
      commit(true);
    },'trash-2','delete').disabled=!L.pages.length;
  }
  const variants=group('Поездка и стоянка',true);
  const options=['Готовая','Как на рабочем столе','Своя','Экран 1','Экран 2','Экран 3'].slice(0,4+L.pages.length);
  for(const [mode,title] of [['drive','Поездка'],['park','Стоянка']]){
    const key=mode+'Layout',custom=mode+'Tiles';
    const prepare=()=>{L[key]='Своя';L[custom]??=clone(L.tiles);if(mode==='park')L.parkFace='Рабочий стол'};
    input(variants,title,L[key]??'Готовая',options,v=>{if(v==='Своя')prepare();else L[key]=v;commit()});
    button(variants,'Настроить · '+title,()=>{prepare();variant=custom;selected=0;tab=0;commit();inspect()},'layout-grid','full');
  }
  fields(variants,[['parkFace','Заставка',['Рабочий стол','Сияние','Музыка','Минимализм','Фото','Итоги поездки']],['parkStill','Без анимации'],['parkDim','Затемнение',[0,85]]]);
  note(variants,'Условия автоматического запуска задаются на магнитоле.');
}
function extraPanel(){
  const file=group('Резервная копия',true);
  note(file,'В JSON сохраняется макет без фото и разрешений Android. Импорт заменит черновик. Изменения отправляются вручную.');
  const line=row(file);
  button(line,'Скачать JSON',()=>{
    const a=node('a',root);a.download='Panorama.json';
    a.href=URL.createObjectURL(new Blob([JSON.stringify(L)],{type:'application/json'}));a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  });
  const upload=node('input',file);upload.type='file';upload.hidden=true;upload.accept='.json,application/json';
  upload.onchange=async()=>{
    try{
      const f=upload.files[0];if(!f)return;
      if(f.size>130000)throw Error('Файл больше 130 КБ.');
      const c=JSON.parse(await f.text());validate(c);
      L=c;L.pages??=[];L.page??=0;setPhoto(null);variant='tiles';selected=0;tab=0;commit();inspect();notify('Макет загружен в черновик');
    }catch(e){notify(e instanceof SyntaxError?'Выберите файл Panorama в формате JSON.':e.message,true)}
    finally{upload.value=''}
  };
  button(line,'Импорт',()=>upload.click());
  fields(group('Сетка и поведение'),[['grid','Сетка'],['magnet','Привязка'],['flexSplit','Гибкие границы'],['foldIdle','Сворачивать неактивные'],['adaptiveTiles','Адаптивные окна'],['vResize','Изменение размера'],['autoContext','По контексту'],['doubleTap','Двойное касание'],['gestures','Два и три пальца']]);
  const choices=['По умолчанию','Меню','Стоянка','Следующий экран','Предыдущий экран','Громкость','Без звука','Пуск / пауза','Карты','День / ночь','Редактор','Выключено'];
  fields(group('Жесты на свободном месте'),[['blankUp','Вверх'],['blankDown','Вниз'],['blankLeft','Влево'],['blankRight','Вправо'],['blankTwice','Двойное касание'],['blankHold','Удержание']].map(([k,n])=>[k,n,choices]));
  fields(group('Полноэкранная музыка'),[['mpFade','Плавный переход'],['mpDim','Затемнение'],['mpVinyl','Винил'],['mpStill','Без движения'],['mpSwipe','Свайпы'],['mpZoom','Приближение'],['mpBar','Панель'],['mpWake','Не выключать экран'],['mpBlur','Размытие'],['mpWave','Визуализация'],['mpWaveStyle','Оформление',['Волна','Столбики','Зеркало','Импульс','Сегменты']],['mpLyrics','Текст песни'],['mpFavorites','Избранное'],['mpWall','Фон из обложки'],['mpWallPower','Интенсивность',[0,100]],['mpCinema','Кинорежим'],['mpLike','Нравится'],['mpQueue','Очередь'],['mpDuck','Приглушение'],['mpDuckPower','Уровень',[0,100]]]);
  note(panel,'Фото и черновик доступны до закрытия страницы. Настройки устройства, права доступа и привязки служб меняются на самой магнитоле.');
}
})();

