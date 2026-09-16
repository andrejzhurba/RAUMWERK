import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight, Bath, BriefcaseBusiness, Building2, Check, ChevronDown,
  ChevronLeft, ChevronRight, Flame, Hammer, Menu, Phone, ShieldCheck,
  Sparkles, Upload, Users, X, Zap
} from 'lucide-react'

const images = {
  hero: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=2200&q=88',
  bath: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=85',
  renovation: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
  heatpump: 'https://images.unsplash.com/photo-1631545806609-53c239b8f531?auto=format&fit=crop&w=1400&q=85',
  heating: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1400&q=85',
  projectA: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=85',
  projectB: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=1400&q=85',
  team: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1500&q=85',
}

const services = [
  { icon: Bath, kicker: 'BAD', title: 'Badsanierung', text: 'Von der gezielten Teilsanierung bis zum kompletten neuen Bad — durchdacht, koordiniert und sauber umgesetzt.', image: images.bath, href: '#badsanierung' },
  { icon: Building2, kicker: 'RAUM', title: 'Komplettsanierung', text: 'Wohnungen und Häuser aus einer Hand modernisieren. Mit klarer Planung, festen Abläufen und einem Ansprechpartner.', image: images.renovation, href: '#sanierung' },
  { icon: Zap, kicker: 'ENERGIE', title: 'Wärmepumpen', text: 'Technisch fundierte Beratung, Planung und Installation — passend zu Gebäude, Heizflächen und Nutzung.', image: images.heatpump, href: '#waermepumpe' },
  { icon: Flame, kicker: 'SERVICE', title: 'Heizung & Kundendienst', text: 'Modernisierung, Wartung, Diagnose und Reparatur für zuverlässige Wärme im Alltag.', image: images.heating, href: '#heizung' },
]

const quizSteps = [
  { title: 'Was möchten Sie modernisieren?', options: ['Komplettbad', 'Teilbad', 'Wanne raus, Dusche rein', 'Barrierefreies Bad'] },
  { title: 'Um welche Immobilie geht es?', options: ['Einfamilienhaus', 'Mehrfamilienhaus', 'Eigentumswohnung', 'Mietwohnung'] },
  { title: 'Wie nutzen Sie die Immobilie?', options: ['Ich bin Eigentümer:in', 'Ich bin Vermieter:in', 'Ich bin Mieter:in'] },
  { title: 'Wann soll es losgehen?', options: ['So bald wie möglich', 'In 1–3 Monaten', 'In 3–6 Monaten', 'Später / noch offen'] },
  { title: 'Welches Budget planen Sie?', options: ['Bis 15.000 €', '15.000–25.000 €', '25.000–40.000 €', 'Noch offen'] },
]

type Lang = 'uk' | 'ru' | 'de'
type Localized = { uk: string; ru: string }

const translations: Record<string, Localized> = {
  'Zum Inhalt springen': { uk: 'Перейти до вмісту', ru: 'Перейти к содержанию' },
  'Sanierung & Haustechnik': { uk: 'Ремонт та інженерні системи', ru: 'Ремонт и инженерные системы' },
  'Startseite': { uk: 'Головна', ru: 'Главная' }, 'Leistungen': { uk: 'Послуги', ru: 'Услуги' },
  'Über uns': { uk: 'Про нас', ru: 'О нас' }, 'Karriere': { uk: 'Вакансії', ru: 'Вакансии' }, 'Kontakt': { uk: 'Контакти', ru: 'Контакты' },
  'Direkt anrufen': { uk: 'Зателефонувати', ru: 'Позвонить' }, 'Kontaktdaten folgen': { uk: 'Контакти буде додано', ru: 'Контакты будут добавлены' },
  'Persönlich. Verlässlich. Regional.': { uk: 'Особисто. Надійно. Поруч.', ru: 'Лично. Надёжно. Рядом.' },
  'SANIERUNG & HAUSTECHNIK IN NRW': { uk: 'РЕМОНТ ТА ІНЖЕНЕРНІ СИСТЕМИ В УКРАЇНІ', ru: 'РЕМОНТ И ИНЖЕНЕРНЫЕ СИСТЕМЫ В УКРАИНЕ' },
  'Räume, die sich': { uk: 'Простір, у якому', ru: 'Пространство, в котором' }, 'richtig anfühlen.': { uk: 'справді добре.', ru: 'по-настоящему хорошо.' },
  'Bad, Wohnen und Wärme aus einer Hand — persönlich geplant und präzise umgesetzt.': { uk: 'Ванні кімнати, житлові простори та опалення з одних рук — індивідуальне планування й точна реалізація.', ru: 'Ванные комнаты, жилые пространства и отопление из одних рук — индивидуальное планирование и точная реализация.' },
  'Projekt starten': { uk: 'Розпочати проєкт', ru: 'Начать проект' }, 'Leistungen entdecken': { uk: 'Переглянути послуги', ru: 'Посмотреть услуги' },
  'Meisterlich koordiniert': { uk: 'Професійна координація', ru: 'Профессиональная координация' }, 'Ein Ansprechpartner. Klare Abläufe.': { uk: 'Один контакт. Зрозумілі етапи.', ru: 'Один контакт. Понятные этапы.' },
  'SCROLLEN': { uk: 'ГОРТАТИ', ru: 'ЛИСТАТЬ' }, 'IN 2 MINUTEN ZUR ERSTEN EINSCHÄTZUNG': { uk: 'ПЕРША ОЦІНКА ЗА 2 ХВИЛИНИ', ru: 'ПЕРВАЯ ОЦЕНКА ЗА 2 МИНУТЫ' },
  'Was dürfen wir für Sie verändern?': { uk: 'Що ви хочете змінити?', ru: 'Что вы хотите изменить?' },
  'BAD': { uk: 'ВАННА', ru: 'ВАННАЯ' }, 'RAUM': { uk: 'ПРОСТІР', ru: 'ПРОСТРАНСТВО' }, 'ENERGIE': { uk: 'ЕНЕРГІЯ', ru: 'ЭНЕРГИЯ' }, 'SERVICE': { uk: 'СЕРВІС', ru: 'СЕРВИС' },
  'Badsanierung': { uk: 'Ремонт ванної', ru: 'Ремонт ванной' }, 'Komplettsanierung': { uk: 'Комплексний ремонт', ru: 'Комплексный ремонт' },
  'Wärmepumpen': { uk: 'Теплові насоси', ru: 'Тепловые насосы' }, 'Heizung & Kundendienst': { uk: 'Опалення та сервіс', ru: 'Отопление и сервис' },
  'UNSERE LEISTUNGEN': { uk: 'НАШІ ПОСЛУГИ', ru: 'НАШИ УСЛУГИ' }, 'Alles für ein Zuhause,': { uk: 'Усе для дому,', ru: 'Всё для дома,' }, 'das zu Ihnen passt.': { uk: 'створеного для вас.', ru: 'созданного для вас.' },
  'Wir verbinden Gestaltung, Handwerk und Haustechnik zu Lösungen, die langfristig funktionieren — ohne unnötige Umwege.': { uk: 'Ми поєднуємо дизайн, майстерність та інженерію у рішеннях, що працюють роками — без зайвих кроків.', ru: 'Мы объединяем дизайн, мастерство и инженерию в решениях, которые работают годами — без лишних шагов.' },
  'Von der gezielten Teilsanierung bis zum kompletten neuen Bad — durchdacht, koordiniert und sauber umgesetzt.': { uk: 'Від часткового оновлення до повністю нової ванної — продумано, організовано й акуратно.', ru: 'От частичного обновления до полностью новой ванной — продуманно, организованно и аккуратно.' },
  'Wohnungen und Häuser aus einer Hand modernisieren. Mit klarer Planung, festen Abläufen und einem Ansprechpartner.': { uk: 'Комплексно оновлюємо квартири й будинки із чітким планом та одним відповідальним менеджером.', ru: 'Комплексно обновляем квартиры и дома с чётким планом и одним ответственным менеджером.' },
  'Technisch fundierte Beratung, Planung und Installation — passend zu Gebäude, Heizflächen und Nutzung.': { uk: 'Технічно обґрунтовані консультація, проєктування та монтаж відповідно до вашого будинку.', ru: 'Технически обоснованные консультация, проектирование и монтаж под ваш дом.' },
  'Modernisierung, Wartung, Diagnose und Reparatur für zuverlässige Wärme im Alltag.': { uk: 'Модернізація, обслуговування, діагностика й ремонт для надійного тепла щодня.', ru: 'Модернизация, обслуживание, диагностика и ремонт для надёжного тепла каждый день.' },
  'Mehr erfahren': { uk: 'Дізнатися більше', ru: 'Узнать больше' }, 'EIN NEUER RAUM': { uk: 'НОВИЙ ПРОСТІР', ru: 'НОВОЕ ПРОСТРАНСТВО' },
  'Der Unterschied': { uk: 'Різницю', ru: 'Разницу' }, 'wird spürbar.': { uk: 'можна відчути.', ru: 'можно почувствовать.' },
  'Individuelle Planung vor Ort': { uk: 'Індивідуальне планування на об’єкті', ru: 'Индивидуальное планирование на объекте' }, 'Koordination aller Gewerke': { uk: 'Координація всіх спеціалістів', ru: 'Координация всех специалистов' }, 'Transparente Schritte und Kosten': { uk: 'Прозорі етапи та вартість', ru: 'Прозрачные этапы и стоимость' },
  'Mein Projekt besprechen': { uk: 'Обговорити мій проєкт', ru: 'Обсудить мой проект' }, 'VORHER': { uk: 'ДО', ru: 'ДО' }, 'NACHHER': { uk: 'ПІСЛЯ', ru: 'ПОСЛЕ' },
  'SO ARBEITEN WIR': { uk: 'ЯК МИ ПРАЦЮЄМО', ru: 'КАК МЫ РАБОТАЕМ' }, 'Klarer Prozess.': { uk: 'Зрозумілий процес.', ru: 'Понятный процесс.' }, 'Gutes Ergebnis.': { uk: 'Якісний результат.', ru: 'Качественный результат.' },
  'Kennenlernen': { uk: 'Знайомство', ru: 'Знакомство' }, 'Vor-Ort-Termin': { uk: 'Огляд об’єкта', ru: 'Осмотр объекта' }, 'Planung & Angebot': { uk: 'План і кошторис', ru: 'План и смета' }, 'Umsetzung': { uk: 'Реалізація', ru: 'Реализация' },
  'Technik, die zum': { uk: 'Техніка, що пасує', ru: 'Техника, которая подходит' }, 'Gebäude passt.': { uk: 'саме вашому будинку.', ru: 'именно вашему дому.' },
  'Bestand prüfen': { uk: 'Перевірити об’єкт', ru: 'Проверить объект' }, 'System planen': { uk: 'Спроєктувати систему', ru: 'Спроектировать систему' }, 'Sauber installieren': { uk: 'Якісно змонтувати', ru: 'Качественно смонтировать' }, 'Verständlich einweisen': { uk: 'Зрозуміло пояснити', ru: 'Понятно объяснить' },
  'Wärmepumpe anfragen': { uk: 'Замовити консультацію', ru: 'Заказать консультацию' }, 'AUSGEWÄHLTE PROJEKTE': { uk: 'ОБРАНІ ПРОЄКТИ', ru: 'ИЗБРАННЫЕ ПРОЕКТЫ' },
  'Handwerk, das': { uk: 'Робота, яку', ru: 'Работа, которую' }, 'man gerne zeigt.': { uk: 'приємно показувати.', ru: 'приятно показывать.' }, 'Projekt anfragen': { uk: 'Обговорити проєкт', ru: 'Обсудить проект' },
  'ÜBER UNS': { uk: 'ПРО НАС', ru: 'О НАС' }, 'Verantwortung beginnt': { uk: 'Відповідальність починається', ru: 'Ответственность начинается' }, 'beim ersten Gespräch.': { uk: 'з першої розмови.', ru: 'с первого разговора.' },
  'Uns kennenlernen': { uk: 'Познайомитися з нами', ru: 'Познакомиться с нами' }, 'KARRIERE': { uk: 'ВАКАНСІЇ', ru: 'ВАКАНСИИ' }, 'AKTUELL GESUCHT': { uk: 'ШУКАЄМО ЗАРАЗ', ru: 'ИЩЕМ СЕЙЧАС' },
  'Gutes Handwerk': { uk: 'Якісній роботі', ru: 'Качественной работе' }, 'braucht gute Menschen.': { uk: 'потрібні хороші люди.', ru: 'нужны хорошие люди.' }, 'Jetzt bewerben': { uk: 'Відгукнутися', ru: 'Откликнуться' },
  'IHR PROJEKT': { uk: 'ВАШ ПРОЄКТ', ru: 'ВАШ ПРОЕКТ' }, 'Erzählen Sie uns,': { uk: 'Розкажіть нам,', ru: 'Расскажите нам,' }, 'was Sie vorhaben.': { uk: 'що ви задумали.', ru: 'что вы задумали.' },
  'Projekt-Check starten': { uk: 'Почати розрахунок', ru: 'Начать расчёт' }, 'Lieber direkt sprechen?': { uk: 'Хочете поговорити особисто?', ru: 'Хотите поговорить лично?' },
  'Kontaktdaten werden vor Veröffentlichung ergänzt': { uk: 'Контакти буде додано перед публікацією', ru: 'Контакты будут добавлены перед публикацией' },
  'RECHTLICHES': { uk: 'ЮРИДИЧНА ІНФОРМАЦІЯ', ru: 'ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ' }, 'REGION': { uk: 'РЕГІОН', ru: 'РЕГИОН' },
  'Jobangebote': { uk: 'Вакансії', ru: 'Вакансии' }, 'Offene Stelle ansehen': { uk: 'Переглянути вакансію', ru: 'Посмотреть вакансию' },
  'PROJEKT-CHECK': { uk: 'РОЗРАХУНОК ПРОЄКТУ', ru: 'РАСЧЁТ ПРОЕКТА' }, 'Damit wir Sie passend beraten können': { uk: 'Щоб ми могли надати точну консультацію', ru: 'Чтобы мы могли дать точную консультацию' },
  'Was möchten Sie modernisieren?': { uk: 'Що ви хочете оновити?', ru: 'Что вы хотите обновить?' }, 'Komplettbad': { uk: 'Ванна під ключ', ru: 'Ванная под ключ' }, 'Teilbad': { uk: 'Частковий ремонт', ru: 'Частичный ремонт' },
  'Wanne raus, Dusche rein': { uk: 'Заміна ванни на душ', ru: 'Замена ванны на душ' }, 'Barrierefreies Bad': { uk: 'Безбар’єрна ванна', ru: 'Безбарьерная ванная' },
  'Um welche Immobilie geht es?': { uk: 'Про який об’єкт ідеться?', ru: 'О каком объекте идёт речь?' }, 'Einfamilienhaus': { uk: 'Приватний будинок', ru: 'Частный дом' }, 'Mehrfamilienhaus': { uk: 'Багатоквартирний будинок', ru: 'Многоквартирный дом' }, 'Eigentumswohnung': { uk: 'Власна квартира', ru: 'Собственная квартира' }, 'Mietwohnung': { uk: 'Орендована квартира', ru: 'Арендованная квартира' },
  'Wann soll es losgehen?': { uk: 'Коли плануєте почати?', ru: 'Когда планируете начать?' }, 'So bald wie möglich': { uk: 'Якомога швидше', ru: 'Как можно скорее' }, 'Später / noch offen': { uk: 'Пізніше / ще не вирішено', ru: 'Позже / ещё не решили' }, 'Noch offen': { uk: 'Ще не вирішено', ru: 'Ещё не решили' },
  'Welches Budget planen Sie?': { uk: 'Який бюджет ви плануєте?', ru: 'Какой бюджет вы планируете?' }, 'Fast geschafft': { uk: 'Майже готово', ru: 'Почти готово' }, 'Wohin dürfen wir uns melden?': { uk: 'Як із вами зв’язатися?', ru: 'Как с вами связаться?' },
  'Name': { uk: 'Ім’я', ru: 'Имя' }, 'Telefon': { uk: 'Телефон', ru: 'Телефон' }, 'E-Mail': { uk: 'Електронна пошта', ru: 'Электронная почта' }, 'Postleitzahl': { uk: 'Поштовий індекс', ru: 'Почтовый индекс' },
  'Fotos der Ausgangssituation hinzufügen': { uk: 'Додати фото об’єкта', ru: 'Добавить фото объекта' }, 'Zurück': { uk: 'Назад', ru: 'Назад' }, 'Kontaktdaten': { uk: 'Контакти', ru: 'Контакты' },
  'Anfrage vorbereiten': { uk: 'Підготувати заявку', ru: 'Подготовить заявку' }, 'VIELEN DANK': { uk: 'ДЯКУЄМО', ru: 'СПАСИБО' }, 'Ihre Angaben sind vorbereitet.': { uk: 'Ваші дані підготовлено.', ru: 'Ваши данные подготовлены.' }, 'Schließen': { uk: 'Закрити', ru: 'Закрыть' },
  'Gute Sanierung beginnt nicht mit Fliesen, sondern mit Zuhören. Wir planen Funktion, Atmosphäre und Technik als ein Ganzes.': { uk: 'Якісний ремонт починається не з плитки, а з уміння слухати. Ми плануємо функцію, атмосферу й техніку як єдине ціле.', ru: 'Качественный ремонт начинается не с плитки, а с умения слушать. Мы планируем функцию, атмосферу и технику как единое целое.' },
  'Sie wissen zu jedem Zeitpunkt, was als Nächstes passiert. Wir halten Wege kurz, Entscheidungen nachvollziehbar und Baustellen organisiert.': { uk: 'Ви завжди знаєте, що буде далі. Ми спрощуємо комунікацію, пояснюємо рішення та підтримуємо порядок на об’єкті.', ru: 'Вы всегда знаете, что будет дальше. Мы упрощаем коммуникацию, объясняем решения и поддерживаем порядок на объекте.' },
  'Wünsche, Rahmen und Immobilie in einem ersten Gespräch verstehen.': { uk: 'З’ясовуємо побажання, умови та особливості об’єкта.', ru: 'Выясняем пожелания, условия и особенности объекта.' },
  'Bestand aufnehmen, Möglichkeiten prüfen und ehrlich beraten.': { uk: 'Оцінюємо стан, перевіряємо можливості та чесно консультуємо.', ru: 'Оцениваем состояние, проверяем возможности и честно консультируем.' },
  'Material, Technik, Ablauf und Kosten nachvollziehbar festlegen.': { uk: 'Узгоджуємо матеріали, техніку, етапи та зрозумілий кошторис.', ru: 'Согласовываем материалы, технику, этапы и понятную смету.' },
  'Koordiniert ausführen, sauber arbeiten und persönlich übergeben.': { uk: 'Координовано виконуємо роботи, підтримуємо чистоту та особисто здаємо результат.', ru: 'Координированно выполняем работы, поддерживаем чистоту и лично сдаём результат.' },
  'Keine pauschale Geräteempfehlung: Wir betrachten Wärmebedarf, Heizflächen, Vorlauftemperatur, Aufstellung und Nutzung zusammen.': { uk: 'Жодних шаблонних рекомендацій: ми разом оцінюємо теплові потреби, систему опалення, температуру подачі, місце монтажу та режим використання.', ru: 'Никаких шаблонных рекомендаций: мы вместе оцениваем потребность в тепле, систему отопления, температуру подачи, место монтажа и режим использования.' },
  'Fördermöglichkeiten werden zum Projektzeitpunkt sachlich geprüft. Keine Förderzusage.': { uk: 'Актуальні програми фінансування перевіряються на момент проєкту. Без необґрунтованих обіцянок.', ru: 'Актуальные программы финансирования проверяются на момент проекта. Без необоснованных обещаний.' },
  'BADSANIERUNG · NRW': { uk: 'РЕМОНТ ВАННОЇ · УКРАЇНА', ru: 'РЕМОНТ ВАННОЙ · УКРАИНА' }, 'Weniger Fugen. Mehr Ruhe.': { uk: 'Менше швів. Більше спокою.', ru: 'Меньше швов. Больше спокойствия.' },
  'KOMPLETTSANIERUNG · NRW': { uk: 'КОМПЛЕКСНИЙ РЕМОНТ · УКРАЇНА', ru: 'КОМПЛЕКСНЫЙ РЕМОНТ · УКРАИНА' }, 'Bestand neu gedacht.': { uk: 'Новий погляд на наявний простір.', ru: 'Новый взгляд на существующее пространство.' },
  'Wir stehen für ehrliche Beratung, sorgfältige Planung und saubere Ausführung. Eigene Fachkräfte und ausgewählte Partner arbeiten als eingespieltes Team.': { uk: 'Ми за чесні консультації, ретельне планування та акуратну реалізацію. Власні фахівці й перевірені партнери працюють як єдина команда.', ru: 'Мы за честные консультации, тщательное планирование и аккуратную реализацию. Собственные специалисты и проверенные партнёры работают как единая команда.' },
  'Ansprechpartner': { uk: 'відповідальний менеджер', ru: 'ответственный менеджер' }, 'für Ihr Projekt': { uk: 'для вашого проєкту', ru: 'для вашего проекта' }, 'Leistungsbereiche': { uk: 'напрями послуг', ru: 'направления услуг' }, 'aus einer Hand': { uk: 'з одних рук', ru: 'из одних рук' },
  'Anlagenmechaniker:in SHK': { uk: 'Монтажник інженерних систем', ru: 'Монтажник инженерных систем' },
  'Für Sanierung, Heizung und Kundendienst in NRW. Kollegiales Team, moderne Arbeitsmittel und klare Abläufe.': { uk: 'Для ремонтних робіт, опалення та сервісу в Україні. Дружня команда, сучасні інструменти й чіткі процеси.', ru: 'Для ремонтных работ, отопления и сервиса в Украине. Дружная команда, современные инструменты и чёткие процессы.' },
  'Ein paar Angaben genügen. Wir melden uns persönlich und klären gemeinsam die nächsten sinnvollen Schritte.': { uk: 'Достатньо кількох відповідей. Ми зв’яжемося особисто та разом визначимо наступні кроки.', ru: 'Достаточно нескольких ответов. Мы свяжемся лично и вместе определим следующие шаги.' },
  'Genaues Einsatzgebiet folgt': { uk: 'Точний регіон роботи буде додано', ru: 'Точный регион работы будет добавлен' },
  'Werde Teil eines Teams, das Qualität sichtbar macht.': { uk: 'Приєднуйтеся до команди, яка робить якість помітною.', ru: 'Присоединяйтесь к команде, которая делает качество заметным.' },
  'Wie nutzen Sie die Immobilie?': { uk: 'Ким ви є щодо об’єкта?', ru: 'Кем вы являетесь по отношению к объекту?' }, 'Ich bin Eigentümer:in': { uk: 'Я власник / власниця', ru: 'Я собственник / собственница' }, 'Ich bin Vermieter:in': { uk: 'Я орендодавець', ru: 'Я арендодатель' }, 'Ich bin Mieter:in': { uk: 'Я орендар', ru: 'Я арендатор' },
  'Ich stimme der Verarbeitung meiner Angaben gemäß der Datenschutzerklärung zu.': { uk: 'Я погоджуюся на обробку моїх даних відповідно до політики конфіденційності.', ru: 'Я соглашаюсь на обработку моих данных согласно политике конфиденциальности.' },
  'Prototyp: Der Versand wird nach Bereitstellung von E-Mail/CRM angebunden.': { uk: 'Прототип: надсилання буде підключено після надання електронної пошти або CRM.', ru: 'Прототип: отправка будет подключена после предоставления электронной почты или CRM.' },
  'Im Live-Betrieb wird die Anfrage sicher an das Unternehmen gesendet.': { uk: 'У робочій версії заявка буде безпечно надіслана компанії.', ru: 'В рабочей версии заявка будет безопасно отправлена компании.' },
}

function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('site-language') as Lang) || 'uk')
  const originalText = useRef(new WeakMap<Node, string>())
  const originalPlaceholder = useRef(new WeakMap<Element, string>())
  const [menuOpen, setMenuOpen] = useState(false)
  const [jobOpen, setJobOpen] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const [compare, setCompare] = useState(56)

  useEffect(() => {
    if (sessionStorage.getItem('job-popup-seen')) return
    const timer = window.setTimeout(() => setJobOpen(true), 5500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('site-language', lang)
    document.documentElement.lang = lang
    document.title = lang === 'uk' ? 'Raumwerk | Ремонт та інженерні системи' : lang === 'ru' ? 'Raumwerk | Ремонт и инженерные системы' : 'Raumwerk NRW | Bad, Sanierung & Haustechnik'
    const root = document.getElementById('root')
    if (!root) return
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    let node: Node | null
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('.language-switcher')) continue
      if (!originalText.current.has(node)) originalText.current.set(node, node.nodeValue || '')
      const original = originalText.current.get(node) || ''
      const key = original.trim()
      const translated = lang === 'de' ? key : translations[key]?.[lang] || key
      node.nodeValue = original.replace(key, translated)
    }
    root.querySelectorAll<HTMLInputElement>('input[placeholder]').forEach(element => {
      if (!originalPlaceholder.current.has(element)) originalPlaceholder.current.set(element, element.placeholder)
      const original = originalPlaceholder.current.get(element) || ''
      const placeholders: Record<string, Localized> = {
        'Vor- und Nachname': { uk: 'Ім’я та прізвище', ru: 'Имя и фамилия' },
        '5-stellige PLZ': { uk: '5-значний індекс', ru: '5-значный индекс' },
      }
      element.placeholder = lang === 'de' ? original : placeholders[original]?.[lang] || original
    })
  }, [lang, menuOpen, jobOpen, quizOpen, step, finished])

  const closeJob = () => { setJobOpen(false); sessionStorage.setItem('job-popup-seen', '1') }
  const progress = useMemo(() => ((step + 1) / (quizSteps.length + 1)) * 100, [step])
  const selectAnswer = (answer: string) => {
    const next = [...answers]; next[step] = answer; setAnswers(next)
    if (step < quizSteps.length - 1) setTimeout(() => setStep(step + 1), 180)
  }

  return <>
    <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Raumwerk Startseite">
        <span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Hauptnavigation">
        <a href="#top">Startseite</a>
        <div className="nav-dropdown"><button>Leistungen <ChevronDown size={15}/></button><div className="dropdown-panel">
          {services.map(s => <a href={s.href} key={s.title}><s.icon size={20}/><span>{s.title}<small>{s.kicker}</small></span></a>)}
        </div></div>
        <a href="#ueber-uns">Über uns</a><a href="#karriere">Karriere</a><a href="#kontakt">Kontakt</a>
      </nav>
      <a className="header-call" href="tel:+490000000000"><Phone size={18}/><span>Direkt anrufen<small>Kontaktdaten folgen</small></span></a>
      <div className="language-switcher" aria-label="Language selector">{(['uk','ru','de'] as Lang[]).map(code => <button key={code} className={lang===code?'active':''} onClick={()=>setLang(code)} lang={code}>{code==='uk'?'UA':code.toUpperCase()}</button>)}</div>
      <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Menü öffnen"><Menu/></button>
    </header>

    {menuOpen && <div className="mobile-menu" role="dialog" aria-modal="true"><button className="close" onClick={()=>setMenuOpen(false)} aria-label="Menü schließen"><X/></button>
      <div className="brand inverse"><span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span></div>
      <div className="language-switcher mobile-languages">{(['uk','ru','de'] as Lang[]).map(code => <button key={code} className={lang===code?'active':''} onClick={()=>setLang(code)}>{code==='uk'?'UA':code.toUpperCase()}</button>)}</div>
      <nav>{['Startseite','Leistungen','Über uns','Karriere','Kontakt'].map(x=><a key={x} onClick={()=>setMenuOpen(false)} href={x==='Startseite'?'#top':`#${x.toLowerCase().replace(' ','-').replace('ü','ue')}`}>{x}<ArrowRight/></a>)}</nav>
      <p>Persönlich. Verlässlich. Regional.</p>
    </div>}

    <main id="main-content">
      <section className="hero" id="top">
        <img src={images.hero} alt="Modernes helles Badezimmer mit Naturstein und Holz" />
        <div className="hero-shade"/>
        <div className="hero-content">
          <p className="eyebrow light"><span/>SANIERUNG & HAUSTECHNIK IN NRW</p>
          <h1>Räume, die sich<br/><em>richtig anfühlen.</em></h1>
          <p className="hero-copy">Bad, Wohnen und Wärme aus einer Hand — persönlich geplant und präzise umgesetzt.</p>
          <div className="hero-actions"><button className="button primary" onClick={()=>setQuizOpen(true)}>Projekt starten <ArrowRight/></button><a className="text-link light" href="#leistungen">Leistungen entdecken <ChevronDown/></a></div>
        </div>
        <div className="hero-proof"><ShieldCheck/><div><b>Meisterlich koordiniert</b><span>Ein Ansprechpartner. Klare Abläufe.</span></div></div>
        <div className="scroll-label">SCROLLEN <span/></div>
      </section>

      <section className="quick-start" aria-label="Projektanfrage">
        <div><p className="eyebrow">IN 2 MINUTEN ZUR ERSTEN EINSCHÄTZUNG</p><h2>Was dürfen wir für Sie verändern?</h2></div>
        <div className="quick-options">{services.map(s=><button key={s.title} onClick={()=>setQuizOpen(true)}><s.icon/><span>{s.title}</span><ArrowRight/></button>)}</div>
      </section>

      <section className="section intro" id="leistungen">
        <div className="section-heading"><div><p className="eyebrow"><span/>UNSERE LEISTUNGEN</p><h2>Alles für ein Zuhause,<br/>das zu Ihnen passt.</h2></div><p>Wir verbinden Gestaltung, Handwerk und Haustechnik zu Lösungen, die langfristig funktionieren — ohne unnötige Umwege.</p></div>
        <div className="service-grid">{services.map((s,i)=><article className={`service-card ${i===0?'featured':''}`} id={s.href.slice(1)} key={s.title}>
          <img src={s.image} alt="" loading="lazy"/><div className="card-overlay"/><div className="service-index">0{i+1}</div><div className="service-content"><p>{s.kicker}</p><h3>{s.title}</h3><span>{s.text}</span><a href="#kontakt" aria-label={`${s.title} anfragen`}>Mehr erfahren <ArrowRight/></a></div>
        </article>)}</div>
      </section>

      <section className="section transformation" id="sanierung">
        <div className="transformation-copy"><p className="eyebrow"><span/>EIN NEUER RAUM</p><h2>Der Unterschied<br/>wird spürbar.</h2><p>Gute Sanierung beginnt nicht mit Fliesen, sondern mit Zuhören. Wir planen Funktion, Atmosphäre und Technik als ein Ganzes.</p><ul><li><Check/>Individuelle Planung vor Ort</li><li><Check/>Koordination aller Gewerke</li><li><Check/>Transparente Schritte und Kosten</li></ul><button className="button dark" onClick={()=>setQuizOpen(true)}>Mein Projekt besprechen <ArrowRight/></button></div>
        <div className="compare" style={{'--split': `${compare}%`} as React.CSSProperties}>
          <img className="after" src={images.projectA} alt="Modernisiertes Badezimmer" loading="lazy"/><div className="before"><img src="https://images.unsplash.com/photo-1564540574859-0dfb63985953?auto=format&fit=crop&w=1400&q=80" alt="Badezimmer vor der Sanierung" loading="lazy"/></div>
          <span className="label before-label">VORHER</span><span className="label after-label">NACHHER</span><div className="compare-line"><span><ChevronLeft/><ChevronRight/></span></div>
          <input aria-label="Vorher-Nachher Vergleich" type="range" min="8" max="92" value={compare} onChange={e=>setCompare(+e.target.value)}/>
        </div>
      </section>

      <section className="section process">
        <div className="section-heading"><div><p className="eyebrow"><span/>SO ARBEITEN WIR</p><h2>Klarer Prozess.<br/>Gutes Ergebnis.</h2></div><p>Sie wissen zu jedem Zeitpunkt, was als Nächstes passiert. Wir halten Wege kurz, Entscheidungen nachvollziehbar und Baustellen organisiert.</p></div>
        <div className="process-grid">{[
          ['01','Kennenlernen','Wünsche, Rahmen und Immobilie in einem ersten Gespräch verstehen.'],
          ['02','Vor-Ort-Termin','Bestand aufnehmen, Möglichkeiten prüfen und ehrlich beraten.'],
          ['03','Planung & Angebot','Material, Technik, Ablauf und Kosten nachvollziehbar festlegen.'],
          ['04','Umsetzung','Koordiniert ausführen, sauber arbeiten und persönlich übergeben.']
        ].map(([n,t,d])=><article key={n}><span>{n}</span><div className="process-icon">{n==='01'?<Users/>:n==='02'?<Bath/>:n==='03'?<Sparkles/>:<Hammer/>}</div><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section className="energy" id="waermepumpe"><div className="energy-image"><img src={images.heatpump} alt="Wärmepumpe neben einem modernen Wohnhaus"/><span>ENERGIE<br/>NEU<br/>DENKEN.</span></div><div className="energy-copy"><p className="eyebrow light"><span/>WÄRMEPUMPEN</p><h2>Technik, die zum<br/>Gebäude passt.</h2><p>Keine pauschale Geräteempfehlung: Wir betrachten Wärmebedarf, Heizflächen, Vorlauftemperatur, Aufstellung und Nutzung zusammen.</p><div className="energy-points"><span><b>01</b>Bestand prüfen</span><span><b>02</b>System planen</span><span><b>03</b>Sauber installieren</span><span><b>04</b>Verständlich einweisen</span></div><a className="button sand" href="#kontakt">Wärmepumpe anfragen <ArrowRight/></a><small>Fördermöglichkeiten werden zum Projektzeitpunkt sachlich geprüft. Keine Förderzusage.</small></div></section>

      <section className="section projects"><div className="section-heading"><div><p className="eyebrow"><span/>AUSGEWÄHLTE PROJEKTE</p><h2>Handwerk, das<br/>man gerne zeigt.</h2></div><a className="text-link" href="#kontakt">Projekt anfragen <ArrowRight/></a></div><div className="project-grid"><figure><img src={images.projectB} alt="Minimalistisches Badezimmer in Naturtönen"/><figcaption><span>BADSANIERUNG · NRW</span><b>Weniger Fugen. Mehr Ruhe.</b></figcaption></figure><figure><img src={images.renovation} alt="Heller modernisierter Wohnraum"/><figcaption><span>KOMPLETTSANIERUNG · NRW</span><b>Bestand neu gedacht.</b></figcaption></figure></div></section>

      <section className="about" id="ueber-uns"><div className="about-copy"><p className="eyebrow light"><span/>ÜBER UNS</p><h2>Verantwortung beginnt<br/>beim ersten Gespräch.</h2><p>Wir stehen für ehrliche Beratung, sorgfältige Planung und saubere Ausführung. Eigene Fachkräfte und ausgewählte Partner arbeiten als eingespieltes Team.</p><div className="facts"><div><b>1</b><span>Ansprechpartner<br/>für Ihr Projekt</span></div><div><b>4</b><span>Leistungsbereiche<br/>aus einer Hand</span></div></div><a className="button outline-light" href="#kontakt">Uns kennenlernen <ArrowRight/></a></div><img src={images.team} alt="Handwerker bei der sorgfältigen Arbeit"/></section>

      <section className="career section" id="karriere"><div><p className="eyebrow"><span/>KARRIERE</p><h2>Gutes Handwerk<br/>braucht gute Menschen.</h2></div><div className="job-card"><BriefcaseBusiness/><div><span>AKTUELL GESUCHT</span><h3>Anlagenmechaniker:in SHK</h3><p>Für Sanierung, Heizung und Kundendienst in NRW. Kollegiales Team, moderne Arbeitsmittel und klare Abläufe.</p></div><a className="button dark" href="mailto:karriere@beispiel.de">Jetzt bewerben <ArrowRight/></a></div></section>

      <section className="contact" id="kontakt"><div><p className="eyebrow light"><span/>IHR PROJEKT</p><h2>Erzählen Sie uns,<br/>was Sie vorhaben.</h2><p>Ein paar Angaben genügen. Wir melden uns persönlich und klären gemeinsam die nächsten sinnvollen Schritte.</p><button className="button sand" onClick={()=>setQuizOpen(true)}>Projekt-Check starten <ArrowRight/></button></div><div className="contact-note"><Phone/><span>Lieber direkt sprechen?</span><b>Kontaktdaten werden vor Veröffentlichung ergänzt</b></div></section>
    </main>

    <footer><div className="brand inverse"><span className="brand-mark">R</span><span>RAUMWERK<small>Sanierung & Haustechnik</small></span></div><div><span>NAVIGATION</span><a href="#leistungen">Leistungen</a><a href="#ueber-uns">Über uns</a><a href="#karriere">Karriere</a><a href="#kontakt">Kontakt</a></div><div><span>RECHTLICHES</span><a href="#">Impressum</a><a href="#">Datenschutz</a><a href="#">Cookie-Einstellungen</a></div><div><span>REGION</span><p>NRW<br/>Genaues Einsatzgebiet folgt</p></div><small>© 2026 Raumwerk. Konzeptdarstellung — Kontaktdaten und Bildrechte vor Launch finalisieren.</small></footer>

    {jobOpen && <div className="job-popup" role="dialog" aria-modal="true" aria-labelledby="job-title"><button onClick={closeJob} aria-label="Schließen"><X/></button><p>AKTUELLE</p><h2 id="job-title">Jobangebote</h2><span>Werde Teil eines Teams, das Qualität sichtbar macht.</span><a href="#karriere" onClick={closeJob}>Offene Stelle ansehen <ArrowRight/></a></div>}

    {quizOpen && <div className="quiz-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-title"><div className="quiz-modal"><button className="quiz-close" onClick={()=>setQuizOpen(false)} aria-label="Projekt-Check schließen"><X/></button>
      {!finished ? <>{<div className="quiz-top"><div><span>PROJEKT-CHECK</span><b>{step+1} / {quizSteps.length+1}</b></div><div className="progress"><i style={{width:`${progress}%`}}/></div></div>}
        {step < quizSteps.length ? <div className="quiz-body"><p>Damit wir Sie passend beraten können</p><h2 id="quiz-title">{quizSteps[step].title}</h2><div className="quiz-options">{quizSteps[step].options.map((o,i)=><button key={o} className={answers[step]===o?'selected':''} onClick={()=>selectAnswer(o)}><span>{String.fromCharCode(65+i)}</span>{o}<ArrowRight/></button>)}</div></div>:
        <form className="quiz-body" onSubmit={e=>{e.preventDefault();setFinished(true)}}><p>Fast geschafft</p><h2>Wohin dürfen wir uns melden?</h2><div className="form-grid"><label>Name<input required placeholder="Vor- und Nachname"/></label><label>Telefon<input required type="tel" placeholder="+49 …"/></label><label>E-Mail<input required type="email" placeholder="name@beispiel.de"/></label><label>Postleitzahl<input required inputMode="numeric" pattern="[0-9]{5}" placeholder="5-stellige PLZ"/></label></div><label className="upload"><Upload/>Fotos der Ausgangssituation hinzufügen <input type="file" multiple accept="image/*,.pdf"/></label><label className="consent"><input required type="checkbox"/>Ich stimme der Verarbeitung meiner Angaben gemäß der Datenschutzerklärung zu.</label><button className="button dark" type="submit">Anfrage vorbereiten <ArrowRight/></button><small>Prototyp: Der Versand wird nach Bereitstellung von E-Mail/CRM angebunden.</small></form>}
        <div className="quiz-nav"><button disabled={step===0} onClick={()=>setStep(Math.max(0,step-1))}><ChevronLeft/> Zurück</button>{step===quizSteps.length-1&&<button onClick={()=>setStep(step+1)}>Kontaktdaten <ArrowRight/></button>}</div></>:
        <div className="success"><span><Check/></span><p>VIELEN DANK</p><h2>Ihre Angaben sind vorbereitet.</h2><p>Im Live-Betrieb wird die Anfrage sicher an das Unternehmen gesendet.</p><button className="button dark" onClick={()=>{setQuizOpen(false);setFinished(false);setStep(0)}}>Schließen</button></div>}
    </div></div>}
  </>
}

export default App
