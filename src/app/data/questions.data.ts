import { Question, Topic } from '../models/quiz.model';

export const TOPICS: Topic[] = [
  { id: 'event-loop', title: 'Event Loop', icon: '🔄' },
  { id: 'dom', title: 'DOM', icon: '🌳' },
  { id: 'events', title: 'События (Events)', icon: '⚡' },
  { id: 'storage', title: 'localStorage / Storage', icon: '💾' },
  { id: 'fetch', title: 'fetch / HTTP', icon: '🌐' },
  { id: 'css', title: 'CSS / SCSS', icon: '🎨' },
];

export const QUESTIONS: Question[] = [

  // ─────────────────────────────────────────────
  // EVENT LOOP
  // ─────────────────────────────────────────────
  {
    id: 'el-1',
    topicId: 'event-loop',
    text: 'Что такое Event Loop в JavaScript?',
    answers: [
      { id: 'a', text: 'Механизм, который позволяет JS выполнять несколько потоков одновременно' },
      { id: 'b', text: 'Механизм, который обрабатывает асинхронные операции, проверяя очередь задач и выполняя их в стеке вызовов' },
      { id: 'c', text: 'Встроенный таймер браузера' },
      { id: 'd', text: 'Часть движка V8, компилирующая JS в байткод' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Event Loop — это бесконечный цикл, который проверяет, пуст ли Call Stack. Если стек пуст, он берёт первую задачу из очереди (Task Queue / Microtask Queue) и помещает её в стек на исполнение. JS однопоточный, но Event Loop позволяет обрабатывать асинхронность.',
  },
  {
    id: 'el-2',
    topicId: 'event-loop',
    text: 'В каком порядке выведутся числа?\n\nconsole.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);',
    answers: [
      { id: 'a', text: '1, 2, 3, 4' },
      { id: 'b', text: '1, 4, 2, 3' },
      { id: 'c', text: '1, 4, 3, 2' },
      { id: 'd', text: '1, 3, 4, 2' },
    ],
    correctAnswerIds: ['c'],
    explanation:
      '1 и 4 — синхронный код, выполняются сразу. Promise.then попадает в Microtask Queue (приоритет выше), поэтому 3 идёт раньше. setTimeout попадает в Macrotask Queue и выполняется последним — 2. Итог: 1 → 4 → 3 → 2.',
  },
  {
    id: 'el-3',
    topicId: 'event-loop',
    text: 'Что такое Microtask Queue и чем она отличается от Macrotask Queue?',
    answers: [
      { id: 'a', text: 'Microtask Queue выполняется после каждой макрозадачи и имеет более высокий приоритет' },
      { id: 'b', text: 'Microtask Queue — это очередь для setTimeout, а Macrotask — для Promise' },
      { id: 'c', text: 'Обе очереди идентичны, разница только в названии' },
      { id: 'd', text: 'Microtask Queue выполняется только при пустом стеке вызовов раз в секунду' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Microtask Queue (Promise.then, queueMicrotask, MutationObserver) обрабатывается полностью после каждой макрозадачи и до следующего рендеринга. Macrotask Queue (setTimeout, setInterval, I/O) — одна задача за итерацию Event Loop. Микрозадачи всегда приоритетнее.',
  },
  {
    id: 'el-4',
    topicId: 'event-loop',
    text: 'Какие из перечисленных API порождают макрозадачи (macrotasks)?',
    answers: [
      { id: 'a', text: 'Promise.then()' },
      { id: 'b', text: 'setTimeout()' },
      { id: 'c', text: 'setInterval()' },
      { id: 'd', text: 'queueMicrotask()' },
      { id: 'e', text: 'MessageChannel' },
    ],
    correctAnswerIds: ['b', 'c', 'e'],
    explanation:
      'Макрозадачи: setTimeout, setInterval, setImmediate (Node.js), MessageChannel, I/O-события. Микрозадачи: Promise.then/catch/finally, queueMicrotask(), MutationObserver, async/await (под капотом Promise).',
  },
  {
    id: 'el-5',
    topicId: 'event-loop',
    text: 'Что произойдёт, если в микрозадаче (Promise.then) бесконечно добавлять новые микрозадачи?',
    answers: [
      { id: 'a', text: 'JS перейдёт к следующей макрозадаче через 1 секунду' },
      { id: 'b', text: 'Страница зависнет, так как Event Loop не перейдёт к следующей макрозадаче' },
      { id: 'c', text: 'Браузер автоматически ограничит количество микрозадач до 1000' },
      { id: 'd', text: 'Выбросится исключение StackOverflow' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Microtask Queue обрабатывается полностью до перехода к следующей макрозадаче. Если микрозадача добавляет новую микрозадачу бесконечно — Event Loop никогда не перейдёт к рендерингу и другим макрозадачам. Страница зависнет.',
  },
  {
    id: 'el-6',
    topicId: 'event-loop',
    text: 'Что такое Call Stack (стек вызовов)?',
    answers: [
      { id: 'a', text: 'Структура данных FIFO, хранящая вызовы асинхронных функций' },
      { id: 'b', text: 'Структура данных LIFO, отслеживающая все активные вызовы функций' },
      { id: 'c', text: 'Область памяти для хранения глобальных переменных' },
      { id: 'd', text: 'Очередь для Web API-событий' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Call Stack — структура данных LIFO (Last In, First Out). Когда вызывается функция — фрейм добавляется в стек. Когда функция завершается — фрейм удаляется. Event Loop помещает задачи в стек только тогда, когда он пуст.',
  },
  {
    id: 'el-7',
    topicId: 'event-loop',
    text: 'Что выведет следующий код?\n\nasync function foo() {\n  console.log(\'A\');\n  await Promise.resolve();\n  console.log(\'B\');\n}\nfoo();\nconsole.log(\'C\');',
    answers: [
      { id: 'a', text: 'A, B, C' },
      { id: 'b', text: 'A, C, B' },
      { id: 'c', text: 'C, A, B' },
      { id: 'd', text: 'A, B, C (все синхронно)' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      '«A» выводится синхронно при вызове foo(). После await код приостанавливается и продолжение (console.log("B")) помещается в Microtask Queue. Синхронный console.log("C") выполняется сразу. После освобождения стека выполняется микрозадача — «B». Итог: A → C → B.',
  },
  {
    id: 'el-8',
    topicId: 'event-loop',
    text: 'Какую роль играют Web APIs (например, setTimeout, fetch) в Event Loop?',
    answers: [
      { id: 'a', text: 'Они выполняются прямо в Call Stack параллельно с основным кодом' },
      { id: 'b', text: 'Они выполняются браузером/Node.js вне стека, а колбэк помещается в очередь задач по завершении' },
      { id: 'c', text: 'Они блокируют Call Stack до своего завершения' },
      { id: 'd', text: 'Они добавляются в Microtask Queue напрямую' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Web APIs (setTimeout, fetch, addEventListener и др.) выполняются браузером вне Call Stack — в отдельных потоках среды выполнения. Когда операция завершается, колбэк помещается в Callback Queue (Macrotask Queue). Event Loop перенесёт его в стек, когда тот опустеет.',
  },

  // ─────────────────────────────────────────────
  // DOM
  // ─────────────────────────────────────────────
  {
    id: 'dom-1',
    topicId: 'dom',
    text: 'Что такое DOM (Document Object Model)?',
    answers: [
      { id: 'a', text: 'Язык разметки, с помощью которого пишут HTML-страницы' },
      { id: 'b', text: 'Программный интерфейс, представляющий HTML-документ в виде дерева объектов, которым можно управлять через JS' },
      { id: 'c', text: 'Движок браузера, который компилирует JavaScript' },
      { id: 'd', text: 'Протокол обмена данными между браузером и сервером' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'DOM — это API браузера, представляющее HTML-документ как дерево узлов (nodes). Каждый тег — это элемент-узел. JS может читать, изменять, добавлять и удалять узлы через document.querySelector, element.appendChild и т.д.',
  },
  {
    id: 'dom-2',
    topicId: 'dom',
    text: 'Чем отличается document.querySelector() от document.getElementById()?',
    answers: [
      { id: 'a', text: 'querySelector принимает CSS-селектор и находит первый подходящий элемент; getElementById ищет только по ID' },
      { id: 'b', text: 'getElementById быстрее, но querySelector находит больше элементов' },
      { id: 'c', text: 'querySelector возвращает коллекцию, getElementById — один элемент' },
      { id: 'd', text: 'Они полностью идентичны' },
    ],
    correctAnswerIds: ['a', 'b'],
    explanation:
      'querySelector принимает любой CSS-селектор ("#id", ".class", "div > p" и т.д.) и возвращает первый найденный элемент или null. getElementById ищет строго по ID и исторически быстрее, так как браузер хранит индекс ID-элементов. Оба возвращают один элемент.',
  },
  {
    id: 'dom-3',
    topicId: 'dom',
    text: 'Что вернёт document.querySelectorAll() и как правильно перебрать результат?',
    answers: [
      { id: 'a', text: 'Массив Array — можно использовать .forEach(), .map()' },
      { id: 'b', text: 'NodeList — статическая коллекция, forEach есть, но map/filter — нет; нужно Array.from()' },
      { id: 'c', text: 'HTMLCollection — живая коллекция, forEach недоступен' },
      { id: 'd', text: 'Всегда возвращает null, если элемент не найден' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'querySelectorAll возвращает статический NodeList. У него есть .forEach(), но нет .map()/.filter(). Для полного функционала массива: Array.from(nodeList) или [...nodeList]. В отличие от HTMLCollection (getElementsByClassName), NodeList не обновляется при изменении DOM.',
  },
  {
    id: 'dom-4',
    topicId: 'dom',
    text: 'Как создать новый элемент и добавить его в DOM?',
    answers: [
      { id: 'a', text: 'document.createElement("div") → element.appendChild(newEl)' },
      { id: 'b', text: 'document.newElement("div") → document.body.push(newEl)' },
      { id: 'c', text: 'element.innerHTML += "<div>текст</div>"' },
      { id: 'd', text: 'element.insertAdjacentHTML("beforeend", "<div>текст</div>")' },
    ],
    correctAnswerIds: ['a', 'd'],
    explanation:
      'Правильных способов несколько. createElement + appendChild — классический подход. insertAdjacentHTML — удобен для вставки HTML-строки в нужную позицию (beforebegin, afterbegin, beforeend, afterend). Вариант с innerHTML += опасен: он пересоздаёт весь innerHTML и удаляет обработчики событий.',
  },
  {
    id: 'dom-5',
    topicId: 'dom',
    text: 'Что такое «живая» (live) коллекция в DOM? Какой метод её возвращает?',
    answers: [
      { id: 'a', text: 'Коллекция, которая автоматически обновляется при изменении DOM. Возвращается getElementsByClassName / getElementsByTagName' },
      { id: 'b', text: 'Коллекция, которая хранится в памяти и никогда не меняется. Возвращается querySelectorAll' },
      { id: 'c', text: 'Любой NodeList является живым' },
      { id: 'd', text: 'Живых коллекций в DOM не существует' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'HTMLCollection, возвращаемая getElementsByClassName() и getElementsByTagName(), является «живой»: если добавить/удалить элемент из DOM, коллекция обновится автоматически. NodeList от querySelectorAll — статический снимок на момент вызова. Это важно учитывать в циклах.',
  },
  {
    id: 'dom-6',
    topicId: 'dom',
    text: 'Чем отличается innerHTML от textContent?',
    answers: [
      { id: 'a', text: 'innerHTML возвращает/устанавливает HTML-разметку внутри элемента, textContent — только текст без тегов' },
      { id: 'b', text: 'textContent быстрее и безопаснее для вставки пользовательского текста, так как не парсит HTML' },
      { id: 'c', text: 'innerHTML интерпретирует теги, что создаёт риск XSS при вставке пользовательского ввода' },
      { id: 'd', text: 'Они полностью идентичны' },
    ],
    correctAnswerIds: ['a', 'b', 'c'],
    explanation:
      'innerHTML парсит строку как HTML и может вызвать XSS, если вставлять непроверенные данные от пользователя. textContent устанавливает текст «как есть», теги экранируются — это безопасно и быстрее. Для отображения пользовательского ввода всегда используй textContent.',
  },
  {
    id: 'dom-7',
    topicId: 'dom',
    text: 'Что такое reflow (layout) и repaint, и чем они отличаются?',
    answers: [
      { id: 'a', text: 'Reflow — пересчёт геометрии элементов (размеры, позиции). Repaint — перерисовка пикселей без изменения геометрии' },
      { id: 'b', text: 'Repaint дороже reflow, так как перерисовывает весь документ' },
      { id: 'c', text: 'Reflow происходит при изменении цвета элемента, repaint — при изменении размера' },
      { id: 'd', text: 'Чтение offsetHeight у элемента может вызвать принудительный reflow' },
    ],
    correctAnswerIds: ['a', 'd'],
    explanation:
      'Reflow (layout) — пересчёт позиций и размеров элементов, дорогая операция. Repaint — перерисовка пикселей (например, смена цвета) без изменения геометрии, дешевле. Чтение свойств offsetHeight, clientWidth и т.д. сразу после изменения стилей вызывает принудительный синхронный reflow — это называется «layout thrashing».',
  },
  {
    id: 'dom-8',
    topicId: 'dom',
    text: 'Как работает метод element.closest(selector)?',
    answers: [
      { id: 'a', text: 'Ищет ближайший дочерний элемент, соответствующий селектору' },
      { id: 'b', text: 'Ищет ближайшего предка (включая сам элемент), соответствующего CSS-селектору' },
      { id: 'c', text: 'Возвращает первого соседнего элемента по селектору' },
      { id: 'd', text: 'Ищет элемент во всём документе по CSS-классу' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'element.closest(selector) проходит по цепочке предков (вверх по DOM-дереву), начиная с самого элемента, и возвращает первый узел, который соответствует CSS-селектору, или null. Удобен для делегирования событий: e.target.closest(".card").',
  },

  // ─────────────────────────────────────────────
  // СОБЫТИЯ (EVENTS)
  // ─────────────────────────────────────────────
  {
    id: 'ev-1',
    topicId: 'events',
    text: 'Что такое всплытие событий (event bubbling)?',
    answers: [
      { id: 'a', text: 'Событие сначала срабатывает на целевом элементе, затем поднимается вверх по DOM до window' },
      { id: 'b', text: 'Событие распространяется сверху вниз от window к целевому элементу' },
      { id: 'c', text: 'Событие срабатывает только на том элементе, на котором произошло' },
      { id: 'd', text: 'Событие автоматически отменяется после первого обработчика' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Большинство DOM-событий всплывают: сначала срабатывает на целевом элементе (target), затем на его родителе, дедушке и так до window. Это позволяет реализовать делегирование событий. Фаза захвата (capturing) — обратная: от window вниз до target.',
  },
  {
    id: 'ev-2',
    topicId: 'events',
    text: 'Как остановить всплытие события?',
    answers: [
      { id: 'a', text: 'event.preventDefault()' },
      { id: 'b', text: 'event.stopPropagation()' },
      { id: 'c', text: 'event.stopImmediatePropagation()' },
      { id: 'd', text: 'return false внутри обработчика (только в jQuery)' },
    ],
    correctAnswerIds: ['b', 'c'],
    explanation:
      'stopPropagation() останавливает всплытие, но другие обработчики на том же элементе всё равно выполнятся. stopImmediatePropagation() останавливает всплытие И отменяет все остальные обработчики на текущем элементе. preventDefault() — только отменяет действие браузера по умолчанию (переход по ссылке, отправка формы), но не останавливает всплытие.',
  },
  {
    id: 'ev-3',
    topicId: 'events',
    text: 'Что такое делегирование событий (event delegation) и зачем оно нужно?',
    answers: [
      { id: 'a', text: 'Добавление обработчика на каждый элемент списка по отдельности' },
      { id: 'b', text: 'Добавление одного обработчика на родительский элемент для обработки событий всех дочерних элементов через всплытие' },
      { id: 'c', text: 'Перенос обработчика события с одного элемента на другой' },
      { id: 'd', text: 'Использование Web Workers для обработки событий в отдельном потоке' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Делегирование: вместо добавления обработчика на каждый <li>, вешаем один на <ul>. Благодаря всплытию, клик по любому <li> достигнет <ul>. Внутри используем e.target.closest("li"). Преимущества: меньше памяти, работает для динамически добавляемых элементов.',
  },
  {
    id: 'ev-4',
    topicId: 'events',
    text: 'Чем отличается addEventListener от атрибута onclick?',
    answers: [
      { id: 'a', text: 'onclick позволяет добавить несколько обработчиков на один элемент' },
      { id: 'b', text: 'addEventListener позволяет добавить несколько обработчиков, управлять фазой (capture/bubble) и легко удалить обработчик' },
      { id: 'c', text: 'onclick нельзя использовать в современном JS' },
      { id: 'd', text: 'Повторное присвоение onclick заменяет предыдущий обработчик' },
    ],
    correctAnswerIds: ['b', 'd'],
    explanation:
      'onclick (и аналоги) — это свойство элемента, повторное присвоение перезапишет предыдущий обработчик. addEventListener позволяет добавить сколько угодно обработчиков одного типа, указать фазу (третий аргумент capture: true), и удалить конкретный обработчик через removeEventListener.',
  },
  {
    id: 'ev-5',
    topicId: 'events',
    text: 'Что такое event.target и event.currentTarget?',
    answers: [
      { id: 'a', text: 'target — элемент, на котором произошло событие; currentTarget — элемент, на котором висит обработчик' },
      { id: 'b', text: 'Они всегда ссылаются на один и тот же элемент' },
      { id: 'c', text: 'currentTarget — элемент, на котором произошло событие; target — родительский элемент' },
      { id: 'd', text: 'target недоступен в фазе захвата' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'event.target — элемент, который изначально вызвал событие (например, конкретная кнопка внутри списка). event.currentTarget — элемент, на котором добавлен обработчик (например, родительский ul). При делегировании событий они будут разными. this внутри обработчика === currentTarget.',
  },
  {
    id: 'ev-6',
    topicId: 'events',
    text: 'Что делает опция { once: true } в addEventListener?',
    answers: [
      { id: 'a', text: 'Обработчик выполнится только один раз и автоматически удалится' },
      { id: 'b', text: 'Запрещает всплытие события' },
      { id: 'c', text: 'Обработчик будет выполнен в фазе захвата' },
      { id: 'd', text: 'Событие перехватит только первый из нескольких обработчиков' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'element.addEventListener("click", handler, { once: true }) — обработчик сработает ровно один раз, после чего автоматически удалится, как если бы вы вызвали removeEventListener. Удобно для одноразовых действий (например, приветственный экран). Другие опции: capture (фаза) и passive (подсказка браузеру, что preventDefault не будет вызван).',
  },
  {
    id: 'ev-7',
    topicId: 'events',
    text: 'Зачем нужна опция { passive: true } в addEventListener для touch/scroll-событий?',
    answers: [
      { id: 'a', text: 'Обработчик не сможет вызвать event.stopPropagation()' },
      { id: 'b', text: 'Браузер не будет ждать завершения обработчика перед прокруткой, что улучшает производительность' },
      { id: 'c', text: 'Событие будет обработано в другом потоке' },
      { id: 'd', text: 'Внутри passive-обработчика нельзя вызвать event.preventDefault()' },
    ],
    correctAnswerIds: ['b', 'd'],
    explanation:
      'По умолчанию браузер ждёт завершения обработчика touchstart/touchmove/wheel, прежде чем начать прокрутку — вдруг обработчик вызовет preventDefault(). С { passive: true } браузер знает, что preventDefault() вызван не будет, и начинает прокрутку немедленно. Это критично для плавности на мобильных устройствах.',
  },
  {
    id: 'ev-8',
    topicId: 'events',
    text: 'Что выведет следующий код при клике на кнопку?\n\n<div id="outer">\n  <button id="inner">Click</button>\n</div>\n\nouter.addEventListener("click", () => console.log("outer"));\ninner.addEventListener("click", () => console.log("inner"));',
    answers: [
      { id: 'a', text: '"inner", затем "outer" (из-за всплытия)' },
      { id: 'b', text: '"outer", затем "inner" (из-за захвата)' },
      { id: 'c', text: 'Только "inner" — всплытие не доходит до outer' },
      { id: 'd', text: 'Порядок не определён стандартом' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'По умолчанию addEventListener слушает фазу всплытия (bubble). Клик по кнопке сначала срабатывает на ней ("inner"), затем всплывает до div ("outer"). Чтобы перехватить событие на пути вниз, нужно передать { capture: true } — тогда "outer" сработает первым.',
  },

  // ─────────────────────────────────────────────
  // LOCALSTORAGE / STORAGE
  // ─────────────────────────────────────────────
  {
    id: 'ls-1',
    topicId: 'storage',
    text: 'Чем localStorage отличается от sessionStorage?',
    answers: [
      { id: 'a', text: 'localStorage сохраняет данные бессрочно (до явной очистки); sessionStorage — только на время вкладки/сессии' },
      { id: 'b', text: 'sessionStorage доступен из всех вкладок одного домена, localStorage — только из текущей' },
      { id: 'c', text: 'localStorage ограничен 5 МБ, sessionStorage — 50 МБ' },
      { id: 'd', text: 'sessionStorage удаляется при закрытии вкладки, localStorage — при закрытии браузера' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'localStorage хранит данные без срока действия — они остаются даже после перезагрузки ОС. sessionStorage существует только пока открыта вкладка: закрыли вкладку — данные удалились. Оба ограничены примерно 5–10 МБ и привязаны к домену (origin). sessionStorage изолирован между вкладками, localStorage — общий для всех вкладок домена.',
  },
  {
    id: 'ls-2',
    topicId: 'storage',
    text: 'Как правильно сохранить объект в localStorage?',
    answers: [
      { id: 'a', text: 'localStorage.setItem("key", myObject) — объект сохранится как есть' },
      { id: 'b', text: 'localStorage.setItem("key", JSON.stringify(myObject))' },
      { id: 'c', text: 'localStorage["key"] = myObject' },
      { id: 'd', text: 'localStorage.setObject("key", myObject)' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'localStorage хранит только строки. Если передать объект напрямую, он сохранится как "[object Object]". Нужно сериализовать: JSON.stringify(obj) при записи и JSON.parse(localStorage.getItem("key")) при чтении. Методы setObject/getObject не существуют в стандартном API.',
  },
  {
    id: 'ls-3',
    topicId: 'storage',
    text: 'Что такое событие "storage" и когда оно срабатывает?',
    answers: [
      { id: 'a', text: 'Срабатывает в текущей вкладке при каждом изменении localStorage' },
      { id: 'b', text: 'Срабатывает в других вкладках того же домена при изменении localStorage' },
      { id: 'c', text: 'Срабатывает при изменении как localStorage, так и sessionStorage' },
      { id: 'd', text: 'Позволяет синхронизировать состояние между вкладками' },
    ],
    correctAnswerIds: ['b', 'd'],
    explanation:
      'window.addEventListener("storage", handler) — событие срабатывает НЕ в той вкладке, которая сделала изменение, а во всех других вкладках того же домена. Это удобный механизм межвкладочной коммуникации. В объекте события доступны: key, oldValue, newValue, storageArea, url.',
  },
  {
    id: 'ls-4',
    topicId: 'storage',
    text: 'Какие ограничения есть у localStorage?',
    answers: [
      { id: 'a', text: 'Хранит только строки — нельзя напрямую сохранить объекты, массивы, числа' },
      { id: 'b', text: 'Ограничение ~5 МБ на домен (зависит от браузера)' },
      { id: 'c', text: 'Синхронный API — операции блокируют главный поток' },
      { id: 'd', text: 'Доступен из Web Workers и Service Workers' },
    ],
    correctAnswerIds: ['a', 'b', 'c'],
    explanation:
      'localStorage: только строки, ~5 МБ лимит, синхронный (блокирующий) API — при больших данных лучше IndexedDB. Недоступен из Web Workers (нет объекта window). Данные привязаны к origin (протокол + домен + порт). В Safari в режиме инкогнито лимит снижается до 0 байт (бросает исключение).',
  },
  {
    id: 'ls-5',
    topicId: 'storage',
    text: 'Как удалить конкретный ключ и полностью очистить localStorage?',
    answers: [
      { id: 'a', text: 'localStorage.delete("key") и localStorage.deleteAll()' },
      { id: 'b', text: 'localStorage.removeItem("key") и localStorage.clear()' },
      { id: 'c', text: 'delete localStorage["key"] и localStorage.flush()' },
      { id: 'd', text: 'localStorage.removeItem("key") и delete localStorage' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'API localStorage: setItem(key, value), getItem(key), removeItem(key), clear(), key(index), length. removeItem удаляет конкретный ключ, clear() — всё хранилище домена. Методы delete/deleteAll/flush не существуют. Оператор delete localStorage["key"] в строгом режиме выбросит ошибку.',
  },
  {
    id: 'ls-6',
    topicId: 'storage',
    text: 'Чем отличается localStorage от Cookie?',
    answers: [
      { id: 'a', text: 'Cookies отправляются на сервер при каждом HTTP-запросе, localStorage — нет' },
      { id: 'b', text: 'Cookies имеют срок действия (expires/max-age), localStorage хранится бессрочно' },
      { id: 'c', text: 'localStorage недоступен из JavaScript, только из сервера' },
      { id: 'd', text: 'Cookies ограничены ~4 КБ, localStorage — ~5 МБ' },
    ],
    correctAnswerIds: ['a', 'b', 'd'],
    explanation:
      'Ключевые отличия: 1) Cookies автоматически включаются в HTTP-заголовки — это их главная роль (сессии, авторизация). 2) Cookies можно защитить флагами HttpOnly (недоступен из JS), Secure (только HTTPS), SameSite (защита от CSRF). 3) localStorage ~5 МБ vs cookies ~4 КБ. 4) localStorage управляется только через JS в браузере.',
  },
  {
    id: 'ls-7',
    topicId: 'storage',
    text: 'Когда стоит использовать IndexedDB вместо localStorage?',
    answers: [
      { id: 'a', text: 'Когда нужно хранить объекты без сериализации в JSON' },
      { id: 'b', text: 'Когда данных много (> нескольких МБ) или нужны транзакции и индексированный поиск' },
      { id: 'c', text: 'Когда нужна работа в Web Workers или Service Workers' },
      { id: 'd', text: 'Когда данные должны автоматически синхронизироваться с сервером' },
    ],
    correctAnswerIds: ['a', 'b', 'c'],
    explanation:
      'IndexedDB — полноценная NoSQL база данных в браузере: асинхронный API (не блокирует поток), объём гигабайты, транзакции, индексы. Доступна из Web Workers и Service Workers (localStorage — нет). Можно хранить Blob, ArrayBuffer, File без сериализации. Порог: если localStorage недостаточно по объёму или нужна асинхронность — переходи на IndexedDB.',
  },

  // ─────────────────────────────────────────────
  // FETCH / HTTP
  // ─────────────────────────────────────────────
  {
    id: 'ft-1',
    topicId: 'fetch',
    text: 'Что возвращает fetch() и как правильно получить JSON из ответа?',
    answers: [
      { id: 'a', text: 'fetch() возвращает Promise<Response>; для JSON нужно вызвать response.json()' },
      { id: 'b', text: 'fetch() сразу возвращает JSON-объект' },
      { id: 'c', text: 'response.json() синхронно возвращает объект' },
      { id: 'd', text: 'response.json() возвращает Promise, который нужно await-ить' },
    ],
    correctAnswerIds: ['a', 'd'],
    explanation:
      'fetch(url) → Promise<Response>. Response — объект с метаданными (status, headers). Тело ответа читается отдельно: response.json() → Promise<any>, response.text() → Promise<string>, response.blob() → Promise<Blob>. Тело можно прочитать только один раз. Правильно: const res = await fetch(url); const data = await res.json();',
  },
  {
    id: 'ft-2',
    topicId: 'fetch',
    text: 'Как fetch обрабатывает HTTP-ошибки (например, 404 или 500)?',
    answers: [
      { id: 'a', text: 'fetch бросает исключение при любом статусе >= 400' },
      { id: 'b', text: 'fetch не бросает исключение для HTTP-ошибок; Promise резолвится, но response.ok === false' },
      { id: 'c', text: 'Нужно проверять response.ok или response.status вручную' },
      { id: 'd', text: 'fetch бросает исключение только при сетевой ошибке (нет соединения, CORS)' },
    ],
    correctAnswerIds: ['b', 'c', 'd'],
    explanation:
      'Это частая ловушка! fetch реджектит Promise только при сетевой ошибке (потеря соединения, CORS). HTTP 404, 500 и т.д. — это всё равно "успешный" fetch. Нужно проверять: if (!response.ok) throw new Error(response.status). response.ok === true при статусах 200–299.',
  },
  {
    id: 'ft-3',
    topicId: 'fetch',
    text: 'Как отправить POST-запрос с JSON-телом через fetch?',
    answers: [
      { id: 'a', text: 'fetch(url, { method: "POST", body: data })' },
      { id: 'b', text: 'fetch(url, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } })' },
      { id: 'c', text: 'fetch.post(url, data)' },
      { id: 'd', text: 'fetch(url, { method: "POST", json: data })' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Для POST с JSON: указать method: "POST", сериализовать тело через JSON.stringify(), и обязательно добавить заголовок Content-Type: "application/json" — иначе сервер не поймёт формат. Метода fetch.post() не существует. Опции json: нет в нативном fetch (есть в axios/ky).',
  },
  {
    id: 'ft-4',
    topicId: 'fetch',
    text: 'Что такое CORS и когда браузер блокирует запрос?',
    answers: [
      { id: 'a', text: 'Cross-Origin Resource Sharing — механизм, позволяющий или запрещающий запросы с другого origin' },
      { id: 'b', text: 'Браузер блокирует запрос, если сервер не вернул заголовок Access-Control-Allow-Origin' },
      { id: 'c', text: 'CORS проверяется только для POST-запросов' },
      { id: 'd', text: 'CORS ограничения работают только в браузере, в Node.js их нет' },
    ],
    correctAnswerIds: ['a', 'b', 'd'],
    explanation:
      'CORS — браузерная политика безопасности. Если JS на site-a.com делает запрос к api.site-b.com, браузер проверяет заголовки ответа. Если Access-Control-Allow-Origin не содержит нужный origin — браузер блокирует ответ (запрос ушёл на сервер, но JS его не получит). CORS не применяется в Node.js/curl — только в браузере. Preflight (OPTIONS) отправляется перед "сложными" запросами.',
  },
  {
    id: 'ft-5',
    topicId: 'fetch',
    text: 'Как отменить fetch-запрос?',
    answers: [
      { id: 'a', text: 'fetch() возвращает объект с методом .cancel()' },
      { id: 'b', text: 'С помощью AbortController: создать controller, передать controller.signal в fetch, вызвать controller.abort()' },
      { id: 'c', text: 'Закрыть вкладку — запрос отменится автоматически' },
      { id: 'd', text: 'fetch нельзя отменить после отправки' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'const controller = new AbortController();\nfetch(url, { signal: controller.signal });\ncontroller.abort(); // отменяет запрос\n\nПосле abort() Promise реджектится с ошибкой AbortError. Это важно для очистки в useEffect (React) или ngOnDestroy (Angular): отменять запросы при размонтировании компонента, чтобы не получать ответ в уже уничтоженный компонент.',
  },
  {
    id: 'ft-6',
    topicId: 'fetch',
    text: 'Чем fetch отличается от XMLHttpRequest (XHR)?',
    answers: [
      { id: 'a', text: 'fetch использует Promise-based API, XHR — колбэки и события' },
      { id: 'b', text: 'XHR умеет отслеживать прогресс загрузки (onprogress), fetch — нет из коробки' },
      { id: 'c', text: 'fetch автоматически отправляет cookies, XHR — нет' },
      { id: 'd', text: 'fetch нельзя использовать в старых браузерах без полифила' },
    ],
    correctAnswerIds: ['a', 'b', 'd'],
    explanation:
      'fetch — современный API на основе Promise. XHR — старый API с событиями (onload, onerror, onprogress). XHR поддерживает прогресс загрузки через onprogress — в fetch это нужно реализовывать вручную через ReadableStream. Cookies: fetch по умолчанию не отправляет cookies cross-origin (нужно credentials: "include"), XHR — аналогично withCredentials = true.',
  },
  {
    id: 'ft-7',
    topicId: 'fetch',
    text: 'Какие HTTP-методы являются "безопасными" (safe) и "идемпотентными" (idempotent)?',
    answers: [
      { id: 'a', text: 'GET и HEAD — безопасные (не изменяют состояние сервера) и идемпотентные' },
      { id: 'b', text: 'POST — идемпотентный, но не безопасный' },
      { id: 'c', text: 'PUT и DELETE — идемпотентные, но не безопасные' },
      { id: 'd', text: 'PATCH — идемпотентный по спецификации HTTP' },
    ],
    correctAnswerIds: ['a', 'c'],
    explanation:
      'Безопасный метод не изменяет состояние сервера (GET, HEAD, OPTIONS). Идемпотентный: повторный вызов даёт тот же результат (GET, HEAD, PUT, DELETE). POST — ни безопасный, ни идемпотентный (два POST = два созданных ресурса). PATCH — теоретически не гарантирует идемпотентность. Это влияет на поведение браузера при повторе запросов после сбоя.',
  },
  {
    id: 'ft-8',
    topicId: 'fetch',
    text: 'Что такое HTTP-заголовки Authorization и как передать Bearer-токен в fetch?',
    answers: [
      { id: 'a', text: 'Authorization: "Bearer <token>" передаётся в теле запроса' },
      { id: 'b', text: 'fetch(url, { headers: { "Authorization": "Bearer " + token } })' },
      { id: 'c', text: 'Токен передаётся автоматически из localStorage' },
      { id: 'd', text: 'Bearer-схема — стандарт для передачи JWT-токенов в HTTP-заголовке' },
    ],
    correctAnswerIds: ['b', 'd'],
    explanation:
      'Bearer-токен передаётся в HTTP-заголовке Authorization: Bearer <token>. В fetch: передай объект headers с ключом "Authorization". Токен НЕ передаётся автоматически — это делается вручную или через интерцепторы (axios interceptors, Angular HttpClient interceptors). Bearer — стандартная схема для JWT (RFC 6750).',
  },

  // ─────────────────────────────────────────────
  // CSS / SCSS
  // ─────────────────────────────────────────────
  {
    id: 'css-1',
    topicId: 'css',
    text: 'Что такое специфичность (specificity) в CSS и как она вычисляется?',
    answers: [
      { id: 'a', text: 'Порядок, в котором браузер загружает CSS-файлы' },
      { id: 'b', text: 'Весовой коэффициент селектора, определяющий приоритет правила. Считается как (inline, id, class/attr/pseudo-class, tag/pseudo-element)' },
      { id: 'c', text: 'Количество свойств в CSS-правиле' },
      { id: 'd', text: 'Позиция правила в файле — последнее правило всегда побеждает' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Специфичность вычисляется как четыре группы: (inline-стили, ID-селекторы, классы/атрибуты/псевдоклассы, теги/псевдоэлементы). Например, #nav .item a — (0,1,1,1). Сравнение идёт слева направо. При равной специфичности побеждает последнее правило в CSS (каскад). !important переопределяет всё.',
  },
  {
    id: 'css-2',
    topicId: 'css',
    text: 'Чему равна специфичность следующих селекторов?\n\nA) #header\nB) .nav li a\nC) div > p.text\nD) [type="text"]',
    answers: [
      { id: 'a', text: 'A — (0,1,0,0), B — (0,0,1,2), C — (0,0,1,2), D — (0,0,1,0)' },
      { id: 'b', text: 'A — (0,1,0,0), B — (0,0,1,2), C — (0,0,1,2), D — (0,0,1,1)' },
      { id: 'c', text: 'A — (1,0,0,0), B — (0,0,3,0), C — (0,0,1,1), D — (0,0,0,1)' },
      { id: 'd', text: 'A — (0,1,0,0), B — (0,0,2,1), C — (0,0,1,2), D — (0,0,1,0)' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      '#header: 1 ID → (0,1,0,0). .nav li a: 1 класс + 2 тега → (0,0,1,2). div > p.text: 1 класс + 2 тега → (0,0,1,2). [type="text"]: 1 атрибут (считается как класс) → (0,0,1,0). Псевдоэлементы ::before/::after считаются как тег (0,0,0,1), псевдоклассы :hover — как класс (0,0,1,0).',
  },
  {
    id: 'css-3',
    topicId: 'css',
    text: 'Как работает Flexbox? Что делают свойства justify-content и align-items?',
    answers: [
      { id: 'a', text: 'justify-content выравнивает по главной оси, align-items — по поперечной' },
      { id: 'b', text: 'justify-content выравнивает по вертикали, align-items — по горизонтали' },
      { id: 'c', text: 'Оба свойства выравнивают элементы по горизонтали' },
      { id: 'd', text: 'justify-content управляет размером флекс-элементов, align-items — их порядком' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Flexbox — одномерная модель раскладки. justify-content управляет распределением элементов вдоль главной оси (при flex-direction: row — горизонталь): flex-start, center, space-between, space-around, space-evenly. align-items управляет выравниванием по поперечной оси (вертикаль при row): stretch, center, flex-start, flex-end, baseline.',
  },
  {
    id: 'css-4',
    topicId: 'css',
    text: 'Что делает свойство flex: 1 1 auto? Расшифруй каждый параметр.',
    answers: [
      { id: 'a', text: 'flex-grow: 1, flex-shrink: 1, flex-basis: auto — элемент может расти и сжиматься, базовый размер — auto' },
      { id: 'b', text: 'flex-direction: 1, flex-wrap: 1, flex-flow: auto' },
      { id: 'c', text: 'Элемент занимает ровно 1px, сжимается до 1px, базовый размер auto' },
      { id: 'd', text: 'flex-grow: auto, flex-shrink: 1, flex-basis: 1' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'flex: <grow> <shrink> <basis>. flex-grow: насколько элемент растёт относительно других (1 — равномерно). flex-shrink: насколько сжимается при нехватке места (1 — равномерно, 0 — не сжимается). flex-basis: начальный размер до применения grow/shrink (auto берёт из width/height, 0 — элемент без базового размера). flex: 1 — шорткат для 1 1 0.',
  },
  {
    id: 'css-5',
    topicId: 'css',
    text: 'Чем CSS Grid отличается от Flexbox? Когда использовать каждый из них?',
    answers: [
      { id: 'a', text: 'Grid — двумерная раскладка (строки и колонки), Flexbox — одномерная (строка или колонка). Grid для сеток, Flexbox — для выравнивания элементов в ряду' },
      { id: 'b', text: 'Grid работает только в Chrome, Flexbox — кроссбраузерный' },
      { id: 'c', text: 'Flexbox поддерживает анимацию, Grid — нет' },
      { id: 'd', text: 'Grid заменяет Flexbox — всегда используй Grid' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Flexbox — одномерный: управляет элементами вдоль одной оси. Идеален для навигационных меню, карточек в ряду, центрирования. Grid — двумерный: управляет строками И колонками одновременно. Идеален для страничной раскладки, сеток карточек, форм. Их можно комбинировать: Grid для общего лейаута, Flexbox — для элементов внутри ячеек Grid.',
  },
  {
    id: 'css-6',
    topicId: 'css',
    text: 'Как создать сетку 3 колонки одинаковой ширины с зазором 16px на CSS Grid?',
    answers: [
      { id: 'a', text: 'grid-template-columns: repeat(3, 1fr); gap: 16px;' },
      { id: 'b', text: 'grid-columns: 3; grid-gap: 16;' },
      { id: 'c', text: 'display: grid; columns: 3; spacing: 16px;' },
      { id: 'd', text: 'grid-template: 3 / 16px;' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'grid-template-columns: repeat(3, 1fr) создаёт 3 колонки, каждая занимает 1 часть доступного пространства (fr — fractional unit). gap (или grid-gap) задаёт отступ между ячейками. Единица fr учитывает уже заданные зазоры. Можно также: repeat(auto-fill, minmax(200px, 1fr)) для адаптивных сеток без медиа-запросов.',
  },
  {
    id: 'css-7',
    topicId: 'css',
    text: 'Что такое BEM и зачем он нужен?',
    answers: [
      { id: 'a', text: 'Браузерный движок для рендеринга CSS' },
      { id: 'b', text: 'Методология именования CSS-классов: Block__Element--Modifier. Решает проблему конфликтов имён и повышает читаемость' },
      { id: 'c', text: 'CSS-препроцессор, расширяющий синтаксис CSS' },
      { id: 'd', text: 'Способ минификации CSS для продакшена' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'BEM — Block Element Modifier. Block — независимый компонент (.card). Element — часть блока, не существующая самостоятельно (.card__title, .card__image). Modifier — вариация блока или элемента (.card--featured, .card__title--large). Преимущества: плоская специфичность (только классы), самодокументируемый код, переиспользуемость. Во многих проектах заменяется CSS Modules или CSS-in-JS.',
  },
  {
    id: 'css-8',
    topicId: 'css',
    text: 'Какие преимущества даёт SCSS перед обычным CSS?',
    answers: [
      { id: 'a', text: 'SCSS компилируется в JavaScript' },
      { id: 'b', text: 'Переменные ($color), вложенность, миксины (@mixin), наследование (@extend), функции, циклы — SCSS компилируется в обычный CSS' },
      { id: 'c', text: 'SCSS поддерживается браузерами напрямую без компиляции' },
      { id: 'd', text: 'SCSS — это то же самое, что CSS Custom Properties (--var)' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'SCSS (Sassy CSS) — надмножество CSS с дополнительными возможностями: переменные ($primary: #333), вложенность селекторов, @mixin (многоразовые блоки стилей), @include (использование миксинов), @extend (наследование), @each/@for (циклы), @function (функции). Всё компилируется в обычный CSS. CSS Custom Properties (--var) — нативная альтернativa для переменных, работает в браузере без компиляции.',
  },
  {
    id: 'css-9',
    topicId: 'css',
    text: 'Чем отличается @mixin с @include от @extend в SCSS?',
    answers: [
      { id: 'a', text: '@mixin/@include — копирует стили в каждое место использования (можно передавать параметры). @extend — группирует селекторы вместе через запятую в выходном CSS' },
      { id: 'b', text: '@mixin создаёт анимации, @extend — переменные' },
      { id: 'c', text: '@extend поддерживает параметры, @mixin — нет' },
      { id: 'd', text: 'Оба делают одно и то же, разница только в синтаксисе' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      '@mixin + @include: код копируется в каждое место применения, поддерживает параметры. Итог: дублирование CSS, но гибкость. @extend: Sass группирует селекторы через запятую (.btn, .btn-primary { ... }), не поддерживает параметры. Итог: компактный CSS, но может создавать неожиданные связи между компонентами. Рекомендация: предпочитай @mixin для изолированных компонентов.',
  },
  {
    id: 'css-10',
    topicId: 'css',
    text: 'Что такое CSS Custom Properties (CSS-переменные) и чем они лучше SCSS-переменных?',
    answers: [
      { id: 'a', text: 'CSS Custom Properties работают только в IE11' },
      { id: 'b', text: 'CSS Custom Properties живут в браузере во время выполнения — их можно менять через JS, они наследуются через каскад, работают в медиа-запросах. SCSS-переменные исчезают после компиляции' },
      { id: 'c', text: 'SCSS-переменные мощнее — они поддерживают типизацию' },
      { id: 'd', text: 'CSS Custom Properties и SCSS-переменные идентичны по возможностям' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'CSS Custom Properties (--color: red; var(--color)) существуют в DOM во время выполнения. Преимущества: изменяются через JS (el.style.setProperty("--color", "blue")), реагируют на псевдоклассы (:root vs .dark-theme), работают внутри @media. SCSS-переменные ($color: red) — это просто подстановка на этапе компиляции, они не существуют в браузере. Для тематизации (dark mode) CSS Custom Properties предпочтительнее.',
  },
  {
    id: 'css-11',
    topicId: 'css',
    text: 'Объясни разницу между position: relative, absolute, fixed и sticky.',
    answers: [
      { id: 'a', text: 'relative — смещается относительно нормального потока, absolute — относительно ближайшего позиционированного предка, fixed — относительно вьюпорта, sticky — комбинация relative и fixed' },
      { id: 'b', text: 'Все варианты удаляют элемент из потока документа' },
      { id: 'c', text: 'fixed и sticky одинаковы — оба зафиксированы' },
      { id: 'd', text: 'absolute — относительно body, fixed — относительно родителя' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'relative: элемент остаётся в потоке, смещается top/left/right/bottom от своей позиции. absolute: вырывается из потока, позиционируется относительно ближайшего предка с position != static. fixed: вырывается из потока, позиция относительно вьюпорта (не скроллируется). sticky: в потоке, пока не достигнет threshold (top: 0), затем «прилипает» — комбо relative + fixed. Важно: absolute нужен позиционированный предок, иначе позиционируется относительно <html>.',
  },
  {
    id: 'css-12',
    topicId: 'css',
    text: 'Что такое stacking context (контекст наложения) и как z-index на самом деле работает?',
    answers: [
      { id: 'a', text: 'z-index всегда работает глобально — элемент с z-index: 999 всегда поверх всех' },
      { id: 'b', text: 'z-index работает только внутри своего stacking context. Новый контекст создаётся при position + z-index, opacity < 1, transform, filter и других свойствах' },
      { id: 'c', text: 'z-index работает только с position: fixed' },
      { id: 'd', text: 'z-index — это глобальный счётчик, максимальное значение — 9999' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Stacking context (контекст наложения) — изолированная «стопка» слоёв. Элементы сравниваются по z-index только внутри одного контекста. Новый контекст создаётся: position + z-index != auto, opacity < 1, transform/filter/perspective != none, will-change, isolation: isolate. Частая проблема: дочерний элемент с z-index: 9999 не перекроет соседний блок, если родители имеют разные stacking context с низким z-index.',
  },
  {
    id: 'css-13',
    topicId: 'css',
    text: 'Как работает CSS-анимация? В чём разница между transition и animation?',
    answers: [
      { id: 'a', text: 'transition — плавный переход между двумя состояниями при изменении свойства. animation — управляемая покадровая анимация с @keyframes, может повторяться и работать без триггера' },
      { id: 'b', text: 'transition мощнее, animation — устаревший способ' },
      { id: 'c', text: 'Оба одинаковы, разница только в синтаксисе' },
      { id: 'd', text: 'animation работает только в Firefox' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'transition: простая анимация от A до B при изменении свойства (hover, класс). Синтаксис: transition: property duration timing-function delay. animation: покадровая анимация через @keyframes, может loop, reverse, alternate, задержка, не требует триггера. Для производительности анимируй только transform и opacity — они обрабатываются на GPU без reflow/repaint. will-change: transform подсказывает браузеру подготовить слой заранее.',
  },
  {
    id: 'css-14',
    topicId: 'css',
    text: 'Какие свойства CSS вызывают reflow (layout), repaint и composite? Почему это важно для производительности?',
    answers: [
      { id: 'a', text: 'width/height/margin — reflow; color/background — repaint; transform/opacity — composite (только GPU)' },
      { id: 'b', text: 'Все свойства вызывают reflow' },
      { id: 'c', text: 'transform вызывает reflow, color — composite' },
      { id: 'd', text: 'Reflow происходит только при изменении display' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Reflow (layout): пересчёт позиций всех элементов. Вызывают: width, height, margin, padding, display, position, font-size. Дорого! Repaint: перерисовка без пересчёта геометрии. Вызывают: color, background, border-color, visibility. Composite (только GPU): перемещение уже отрисованных слоёв. Вызывают: transform, opacity. Максимально дёшево. Для плавных 60fps анимаций — анимируй только transform и opacity. Чтение offsetHeight принудительно вызывает синхронный reflow.',
  },
  {
    id: 'css-15',
    topicId: 'css',
    text: 'Что такое CSS-модули (CSS Modules) и какую проблему они решают?',
    answers: [
      { id: 'a', text: 'CSS-модули — это npm-пакеты с готовыми стилями' },
      { id: 'b', text: 'CSS Modules автоматически генерируют уникальные имена классов при компиляции, изолируя стили компонента и устраняя конфликты имён в глобальном пространстве' },
      { id: 'c', text: 'CSS-модули позволяют писать CSS внутри JS-файлов' },
      { id: 'd', text: 'CSS Modules — это полифилл для старых браузеров' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'CSS Modules решают проблему глобального пространства имён CSS. При компиляции .button превращается в .Button_button__3xYz — уникальный хэш. В коде: import styles from "./Button.module.css"; className={styles.button}. Стили изолированы по компоненту. В Angular аналог — ViewEncapsulation.Emulated (добавляет _ngcontent-xxx атрибуты). Альтернативы: CSS-in-JS (styled-components, emotion), Tailwind CSS (utility-first).',
  },
  {
    id: 'css-16',
    topicId: 'css',
    text: 'Как работает наследование в CSS? Какие свойства наследуются, а какие нет?',
    answers: [
      { id: 'a', text: 'Все CSS-свойства наследуются от родителя к потомку' },
      { id: 'b', text: 'Типографические свойства (color, font-*, line-height) наследуются. Блочные (margin, padding, border, background) — не наследуются. Ключевое слово inherit принудительно включает наследование' },
      { id: 'c', text: 'Наследование работает только на двух уровнях вложенности' },
      { id: 'd', text: 'Наследуются только margin и padding' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Наследуемые свойства: color, font-family, font-size, font-weight, line-height, text-align, visibility, cursor и другие типографические. Не наследуются: background, border, margin, padding, width, height, display, position. Ключевые слова: inherit — взять у родителя; initial — сбросить к дефолтному; unset — inherit если наследуемое, иначе initial; revert — вернуть к browser defaults.',
  },
  {
    id: 'css-17',
    topicId: 'css',
    text: 'Что такое CSS-каскад? В каком порядке браузер применяет стили?',
    answers: [
      { id: 'a', text: 'Браузер применяет только последнее правило в файле' },
      { id: 'b', text: 'Порядок: важность (!important) → специфичность → порядок объявления. Источники: браузерные стили → пользовательские стили → авторские стили' },
      { id: 'c', text: 'Стили всегда применяются в порядке загрузки файлов' },
      { id: 'd', text: 'Inline-стили имеют ту же специфичность, что и ID' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Каскад — алгоритм разрешения конфликтов CSS-правил. Приоритет по убыванию: 1) !important (автор) 2) !important (пользователь/браузер) 3) inline-стили 4) специфичность ID 5) специфичность класс/атрибут 6) специфичность тег 7) порядок в файле. Источники: UA stylesheet (браузер) < user stylesheet < author stylesheet. @layer (CSS Cascade Layers, 2022) добавляет управление слоями.',
  },
  {
    id: 'css-18',
    topicId: 'css',
    text: 'Какие существуют способы реализации адаптивной (responsive) вёрстки?',
    answers: [
      { id: 'a', text: 'Media queries (@media), единицы vw/vh/vmin, CSS Grid auto-fill/minmax, clamp(), container queries (@container)' },
      { id: 'b', text: 'Только через JavaScript — CSS не умеет адаптироваться' },
      { id: 'c', text: 'Только через фиксированные точки breakpoints в Bootstrap' },
      { id: 'd', text: 'Адаптивность достигается только через процентные значения' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      '@media (max-width: 768px): классический подход с breakpoints. Viewport units: vw, vh, svh (small viewport height, без UI), dvh (dynamic). clamp(min, preferred, max): плавное масштабирование без медиа-запросов — clamp(16px, 4vw, 24px). CSS Grid: repeat(auto-fill, minmax(250px, 1fr)) — автоматическая адаптация без JS. Container Queries (@container): компонент адаптируется под размер своего контейнера, а не вьюпорта.',
  },
  {
    id: 'css-19',
    topicId: 'css',
    text: 'Что такое псевдоэлементы ::before и ::after? Как они работают и где применяются?',
    answers: [
      { id: 'a', text: '::before и ::after создают виртуальный первый и последний дочерний элемент через CSS. Требуют свойство content. Используются для декора без изменения HTML' },
      { id: 'b', text: '::before запускается перед загрузкой страницы, ::after — после' },
      { id: 'c', text: 'Это обработчики событий в CSS' },
      { id: 'd', text: '::before и ::after работают только с блочными элементами' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      '::before и ::after — псевдоэлементы, создающие виртуальный дочерний элемент в начале/конце содержимого. Обязательно свойство content (может быть пустым: content: ""). Применения: иконки и декоративные элементы, clearfix (::after { content: ""; display: block; clear: both }), кастомные счётчики (counter-increment), бейджи, стрелки-треугольники через border-trick. Не генерируют настоящие DOM-узлы, недоступны для screen readers.',
  },
  {
    id: 'css-20',
    topicId: 'css',
    text: 'Как работает box model в CSS? Чем отличается box-sizing: content-box от border-box?',
    answers: [
      { id: 'a', text: 'content-box: width включает только content. border-box: width включает content + padding + border. border-box удобнее для расчётов' },
      { id: 'b', text: 'border-box добавляет border снаружи элемента, content-box — внутри' },
      { id: 'c', text: 'Оба режима дают одинаковый результат' },
      { id: 'd', text: 'box-sizing влияет только на блочные элементы' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Box model: каждый элемент — прямоугольник content + padding + border + margin. content-box (дефолт): width = ширина content. Итоговая ширина = width + padding + border. border-box: width = content + padding + border. Реальный content сжимается. Стандартная практика: * { box-sizing: border-box } — упрощает вёрстку форм и сеток. Margin в box model не входит ни в один режим и всегда добавляется снаружи.',
  },
  {
    id: 'css-21',
    topicId: 'css',
    text: 'Что такое margin collapsing (схлопывание отступов)? Когда это происходит?',
    answers: [
      { id: 'a', text: 'Вертикальные margin соседних блочных элементов схлопываются в больший из двух. Происходит между соседями в потоке, родителем и первым/последним ребёнком, пустым блоком' },
      { id: 'b', text: 'Margin collapsing — это баг браузера, исправленный в 2020' },
      { id: 'c', text: 'Схлопываются только горизонтальные margin' },
      { id: 'd', text: 'Схлопывание происходит только при использовании float' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'Margin collapsing (схлопывание): вертикальные margins двух соседних блоков объединяются в один — берётся максимальный. Три случая: 1) Соседние блоки: margin-bottom + margin-top → max. 2) Родитель + первый ребёнок: если нет border/padding/overflow у родителя, margin-top ребёнка «вытекает» наружу. 3) Пустой блок: margin-top + margin-bottom блока схлопываются. Не работает при: display: flex/grid, float, overflow: hidden, position: absolute/fixed.',
  },
  {
    id: 'css-22',
    topicId: 'css',
    text: 'Что такое SCSS-плейсхолдер (%placeholder) и когда его использовать?',
    answers: [
      { id: 'a', text: '%placeholder — это SCSS-переменная специального вида' },
      { id: 'b', text: '%placeholder — это «тихий» класс, который не попадает в CSS сам по себе, только через @extend. Используется для базовых стилей без засорения CSS лишними селекторами' },
      { id: 'c', text: '%placeholder — аналог @mixin, только без параметров' },
      { id: 'd', text: '%placeholder работает как CSS Custom Property' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'SCSS placeholder (%button-base) — это правило, которое не выводится в CSS, если не используется через @extend. В отличие от класса .button-base, который попадёт в CSS независимо. Пример: %flex-center { display: flex; justify-content: center; align-items: center; } — .header { @extend %flex-center; }. В итоговом CSS: .header { display: flex; ... } — без %flex-center. Предпочтительнее @extend на обычном классе, т.к. не генерирует лишний CSS.',
  },
  {
    id: 'css-23',
    topicId: 'css',
    text: 'Как работают CSS-счётчики (counter-reset, counter-increment, counter())?',
    answers: [
      { id: 'a', text: 'CSS-счётчики — это только встроенные нумерованные списки (ol)' },
      { id: 'b', text: 'counter-reset создаёт/сбрасывает счётчик, counter-increment увеличивает его, counter() выводит значение через content в ::before/::after. Позволяют нумеровать любые элементы без JS' },
      { id: 'c', text: 'CSS-счётчики работают только с числами и не поддерживают форматирование' },
      { id: 'd', text: 'Счётчики можно использовать только в ordered list' },
    ],
    correctAnswerIds: ['b'],
    explanation:
      'Пример: ol { counter-reset: section; } li::before { counter-increment: section; content: counter(section) ". "; }. counter-reset: инициализирует счётчик (можно задать начальное значение). counter-increment: увеличивает счётчик при каждом совпадении. counter(name, style): выводит значение (decimal, upper-roman и т.д.). counters() — вложенные счётчики. Применяется для нумерации разделов, шагов, кастомных списков без изменения HTML.',
  },
  {
    id: 'css-24',
    topicId: 'css',
    text: 'Что такое CSS logical properties? Чем padding-inline отличается от padding-left?',
    answers: [
      { id: 'a', text: 'Логические свойства не зависят от физического направления — они адаптируются к writing-mode и direction. padding-inline-start = padding-left для LTR, но padding-right для RTL' },
      { id: 'b', text: 'padding-inline — сокращение для padding-left и padding-right одновременно' },
      { id: 'c', text: 'Logical properties работают только в Chrome 2023+' },
      { id: 'd', text: 'padding-inline и padding-left полностью идентичны' },
    ],
    correctAnswerIds: ['a'],
    explanation:
      'CSS Logical Properties — абстракция над физическими направлениями. Физические: top/right/bottom/left. Логические: block-start/block-end (вертикаль по умолчанию), inline-start/inline-end (горизонталь). padding-inline-start: в LTR = padding-left, в RTL = padding-right. Важно для i18n (арабский, иврит). Сокращения: margin-inline (inline-start + inline-end), padding-block (block-start + block-end). Современные проекты переходят на логические свойства.',
  },
  {
    id: 'css-25',
    topicId: 'css',
    text: 'Какие из перечисленных утверждений об SCSS верны?',
    answers: [
      { id: 'a', text: 'Вложенность селекторов в SCSS транслируется в обычные CSS-правила при компиляции' },
      { id: 'b', text: 'SCSS-переменные ($var) и CSS Custom Properties (--var) одинаково работают в браузере' },
      { id: 'c', text: '@use заменяет @import и предотвращает многократную загрузку одного файла' },
      { id: 'd', text: 'map-get() и @each позволяют итерироваться по SCSS-словарям' },
      { id: 'e', text: 'SCSS поддерживает условия через @if/@else' },
    ],
    correctAnswerIds: ['a', 'c', 'd', 'e'],
    explanation:
      '@use (модернизированная замена @import): загружает модуль один раз, создаёт пространство имён (@use "colors" as c; color: c.$primary). Вложенность: .parent { .child { } } → .parent .child { }. SCSS-переменные ($var) существуют только при компиляции — НЕ в браузере. CSS Custom Properties (--var) — в браузере в runtime. map-get($map, key), @each $key, $val in $map — итерация по Maps. @if $size == "lg" { ... } @else { ... } — условная логика в SCSS.',
  },
];
