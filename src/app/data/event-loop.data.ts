import { Question, Topic } from '../models/quiz.model';

export const TOPICS: Topic[] = [
  { id: 'event-loop', title: 'Event Loop', icon: '🔄' },
];

export const QUESTIONS: Question[] = [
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
];
