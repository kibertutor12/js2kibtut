export const modules = [
  {
    id: 'loops',
    title: 'Циклы',
    emoji: '🔄',
    description: 'Научись повторять действия в программе',
    color: '#FF6B6B',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
    theory: {
      title: 'Что такое циклы? 🔄',
      sections: [
        {
          title: 'Зачем нужны циклы?',
          content: `Представь, что тебе нужно написать "Привет!" 100 раз. Без циклов пришлось бы писать 100 строчек кода! 😱

Цикл — это способ повторить какое-то действие много раз. Компьютер сделает всю скучную работу за тебя! 🎉`,
          code: `// Вместо того, чтобы писать:
console.log("Привет!");
console.log("Привет!");
console.log("Привет!");
// ... и так 100 раз 😫

// Можно написать цикл:
for (let i = 0; i < 100; i++) {
  console.log("Привет!");
}`
        },
        {
          title: 'Цикл FOR — когда знаешь сколько раз',
          content: `Цикл **for** используется, когда ты точно знаешь, сколько раз нужно повторить действие.

Он состоит из трёх частей:
• **Начало** — откуда начинаем счёт (let i = 0)
• **Условие** — пока оно правдиво, цикл работает (i < 5)
• **Шаг** — как меняется счётчик (i++)`,
          code: `// Выведем числа от 1 до 5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// Результат: 1, 2, 3, 4, 5

// i++ означает "увеличить i на 1"
// Это то же самое, что i = i + 1`
        },
        {
          title: 'Цикл WHILE — пока условие верно',
          content: `Цикл **while** работает, пока условие остаётся истинным. Он подходит, когда заранее неизвестно количество повторений.

⚠️ Важно: следи за условием! Если оно всегда будет истинным, цикл никогда не остановится (это называется "бесконечный цикл").`,
          code: `// Выведем числа от 1 до 5 с помощью while
let i = 1;
while (i <= 5) {
  console.log(i);
  i++; // Не забудь увеличивать счётчик!
}

// Пример: ждём, пока число станет больше 100
let число = 1;
while (число <= 100) {
  число = число * 2; // Умножаем на 2
}
console.log(число); // 128`
        },
        {
          title: 'Когда что использовать? 🤔',
          content: `**FOR** — когда знаешь количество повторений:
• Вывести числа от 1 до 10
• Пройтись по массиву
• Повторить действие N раз

**WHILE** — когда количество неизвестно:
• Ждать пока игрок не угадает число
• Повторять, пока не выполнится условие
• Читать данные, пока они не закончатся`,
          code: `// FOR: знаем, что нужно 5 раз
for (let i = 0; i < 5; i++) {
  console.log("Повтор #" + (i + 1));
}

// WHILE: не знаем сколько раз
let угадано = false;
let попытки = 0;
while (!угадано) {
  попытки++;
  // ... логика угадывания ...
  if (попытки > 10) угадано = true;
}`
        }
      ]
    },
    tasks: [
      {
        id: 'loops-1',
        level: 1,
        title: 'Числа от 1 до 10',
        description: `Напиши программу с циклом **for**, которая выводит числа от 1 до 10.

Каждое число должно выводиться на новой строке с помощью \`console.log()\`.`,
        hint: 'Используй цикл for с начальным значением 1 и условием <= 10',
        coins: 1,
        template: `// Твой код здесь
for (let i = 1; i <= 10; i++) {
  // Выведи число i
}`,
        tests: [
          {
            name: 'Выводит числа от 1 до 10',
            check: (output) => {
              const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].join('\n')
              return output.trim() === expected
            }
          }
        ],
        solution: `for (let i = 1; i <= 10; i++) {
  console.log(i);
}`
      },
      {
        id: 'loops-2',
        level: 1,
        title: 'Привет 5 раз',
        description: `Используя цикл **while**, выведи слово "Hello!" ровно 5 раз.

Не забудь про счётчик, чтобы цикл не стал бесконечным! 😉`,
        hint: 'Создай переменную-счётчик перед циклом и увеличивай её внутри цикла',
        coins: 1,
        template: `// Создай счётчик
let count = 0;

// Напиши цикл while
`,
        tests: [
          {
            name: 'Выводит Hello! пять раз',
            check: (output) => {
              const lines = output.trim().split('\n')
              return lines.length === 5 && lines.every(l => l === 'Hello!')
            }
          }
        ],
        solution: `let count = 0;
while (count < 5) {
  console.log("Hello!");
  count++;
}`
      },
      {
        id: 'loops-3',
        level: 2,
        title: 'Сумма чисел от 1 до N',
        description: `Напиши программу, которая считает сумму всех чисел от 1 до N.

В примере N = 100. Правильный ответ для N=100 это 5050.

Выведи только итоговую сумму.`,
        hint: 'Создай переменную sum = 0 перед циклом и добавляй к ней каждое число',
        coins: 2,
        template: `let n = 100;
let sum = 0;

// Напиши цикл, который сложит все числа от 1 до n

console.log(sum);`,
        tests: [
          {
            name: 'Сумма чисел от 1 до 100 равна 5050',
            check: (output) => output.trim() === '5050'
          }
        ],
        solution: `let n = 100;
let sum = 0;

for (let i = 1; i <= n; i++) {
  sum = sum + i;
}

console.log(sum);`
      },
      {
        id: 'loops-4',
        level: 2,
        title: 'Факториал числа',
        description: `Напиши программу, которая вычисляет **факториал** числа 5.

Факториал — это произведение всех чисел от 1 до N.
Например: 5! = 1 × 2 × 3 × 4 × 5 = 120

Выведи результат (должно получиться 120).`,
        hint: 'Начни с result = 1 и умножай на каждое число в цикле',
        coins: 2,
        template: `let n = 5;
let result = 1;

// Напиши цикл для вычисления факториала

console.log(result);`,
        tests: [
          {
            name: 'Факториал 5 равен 120',
            check: (output) => output.trim() === '120'
          }
        ],
        solution: `let n = 5;
let result = 1;

for (let i = 1; i <= n; i++) {
  result = result * i;
}

console.log(result);`
      },
      {
        id: 'loops-5',
        level: 3,
        title: 'Таблица умножения',
        description: `Напиши программу с вложенными циклами, которая выводит таблицу умножения от 1 до 5.

Формат вывода каждой строки: "2 x 3 = 6"

Нужно вывести все комбинации: 1×1, 1×2, ..., 5×5`,
        hint: 'Используй два вложенных цикла for: внешний для первого числа, внутренний для второго',
        coins: 3,
        template: `// Внешний цикл для первого числа
for (let i = 1; i <= 5; i++) {
  // Внутренний цикл для второго числа
  for (let j = 1; j <= 5; j++) {
    // Выведи результат умножения
  }
}`,
        tests: [
          {
            name: 'Выводит таблицу умножения',
            check: (output) => {
              const lines = output.trim().split('\n')
              if (lines.length !== 25) return false
              // Проверяем несколько строк
              return lines[0].includes('1 x 1 = 1') && 
                     lines[4].includes('1 x 5 = 5') &&
                     lines[24].includes('5 x 5 = 25')
            }
          }
        ],
        solution: `for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    console.log(i + " x " + j + " = " + (i * j));
  }
}`
      },
      {
        id: 'loops-6',
        level: 3,
        title: 'Прямоугольник из звёздочек',
        description: `Нарисуй прямоугольник размером 5×3 из символов *.

Результат должен выглядеть так:
\`\`\`
*****
*****
*****
\`\`\`

(5 звёздочек в ширину, 3 строки в высоту)`,
        hint: 'Внешний цикл — строки (3), внутренний — собирает строку из звёздочек (5)',
        coins: 3,
        template: `let width = 5;
let height = 3;

// Напиши вложенные циклы
`,
        tests: [
          {
            name: 'Выводит прямоугольник 5x3',
            check: (output) => {
              const lines = output.trim().split('\n')
              return lines.length === 3 && 
                     lines.every(l => l === '*****')
            }
          }
        ],
        solution: `let width = 5;
let height = 3;

for (let row = 0; row < height; row++) {
  let line = "";
  for (let col = 0; col < width; col++) {
    line = line + "*";
  }
  console.log(line);
}`
      }
    ]
  },
  {
    id: 'arrays',
    title: 'Массивы',
    emoji: '📦',
    description: 'Храни много данных в одном месте',
    color: '#4ECDC4',
    gradient: 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
    theory: {
      title: 'Массивы — коробки для данных 📦',
      sections: [
        {
          title: 'Что такое массив?',
          content: `Представь, что у тебя есть коробка с пронумерованными ячейками. В каждую ячейку можно положить что-то одно: число, слово или другое значение.

**Массив** — это именно такая коробка! Он позволяет хранить много значений под одним именем.

📍 Нумерация ячеек начинается с **0**, а не с 1!`,
          code: `// Создаём массив фруктов
let fruits = ["яблоко", "банан", "апельсин"];

// Ячейки пронумерованы:
// [0] = "яблоко"
// [1] = "банан"  
// [2] = "апельсин"

console.log(fruits[0]); // "яблоко"
console.log(fruits[2]); // "апельсин"`
        },
        {
          title: 'Создание и доступ к элементам',
          content: `Массив создаётся с помощью квадратных скобок **[ ]**.

Чтобы получить элемент, используй его **индекс** (номер) в квадратных скобках.

Свойство **.length** покажет, сколько элементов в массиве.`,
          code: `// Массив чисел
let numbers = [10, 20, 30, 40, 50];

// Получаем элементы по индексу
console.log(numbers[0]); // 10 (первый элемент)
console.log(numbers[4]); // 50 (последний элемент)

// Узнаём длину массива
console.log(numbers.length); // 5

// Последний элемент всегда по индексу length - 1
console.log(numbers[numbers.length - 1]); // 50`
        },
        {
          title: 'Добавление и изменение элементов',
          content: `Массивы можно изменять!

• **push()** — добавить элемент в конец
• **pop()** — удалить последний элемент
• Можно изменить элемент напрямую по индексу`,
          code: `let animals = ["кот", "собака"];

// Добавляем в конец
animals.push("хомяк");
console.log(animals); // ["кот", "собака", "хомяк"]

// Меняем элемент
animals[0] = "тигр";
console.log(animals); // ["тигр", "собака", "хомяк"]

// Удаляем последний
animals.pop();
console.log(animals); // ["тигр", "собака"]`
        },
        {
          title: 'Перебор массива циклом',
          content: `Чтобы пройтись по всем элементам массива, используй цикл **for**!

Это комбинация циклов и массивов — очень мощный инструмент! 💪`,
          code: `let colors = ["красный", "зелёный", "синий"];

// Перебираем все элементы
for (let i = 0; i < colors.length; i++) {
  console.log(colors[i]);
}
// Выведет:
// красный
// зелёный
// синий

// Можно делать с элементами что угодно!
let numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}
console.log(sum); // 15`
        }
      ]
    },
    tasks: [
      {
        id: 'arrays-1',
        level: 1,
        title: 'Список фруктов',
        description: `Создай массив из трёх своих любимых фруктов и выведи каждый элемент на новой строке.

Используй цикл **for** для вывода.`,
        hint: 'Создай массив, затем используй цикл от 0 до array.length',
        coins: 1,
        template: `// Создай массив фруктов
let fruits = ["", "", ""];

// Выведи каждый фрукт с помощью цикла
`,
        tests: [
          {
            name: 'Выводит три фрукта',
            check: (output) => {
              const lines = output.trim().split('\n').filter(l => l.length > 0)
              return lines.length === 3
            }
          }
        ],
        solution: `let fruits = ["яблоко", "банан", "апельсин"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}`
      },
      {
        id: 'arrays-2',
        level: 1,
        title: 'Сумма элементов массива',
        description: `Дан массив чисел: [2, 5, 8, 3, 6]

Найди **сумму** всех элементов массива и выведи результат.

Ответ должен быть: 24`,
        hint: 'Создай переменную sum = 0, затем в цикле добавляй к ней каждый элемент',
        coins: 1,
        template: `let numbers = [2, 5, 8, 3, 6];
let sum = 0;

// Найди сумму всех элементов

console.log(sum);`,
        tests: [
          {
            name: 'Сумма равна 24',
            check: (output) => output.trim() === '24'
          }
        ],
        solution: `let numbers = [2, 5, 8, 3, 6];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log(sum);`
      },
      {
        id: 'arrays-3',
        level: 2,
        title: 'Поиск максимума',
        description: `Дан массив чисел: [15, 7, 23, 9, 42, 18, 3]

Найди **наибольшее** число в массиве и выведи его.

Ответ должен быть: 42`,
        hint: 'Храни текущий максимум в переменной, сравнивай с каждым элементом',
        coins: 2,
        template: `let numbers = [15, 7, 23, 9, 42, 18, 3];

// Найди максимальное число
let max = numbers[0]; // Начинаем с первого элемента

console.log(max);`,
        tests: [
          {
            name: 'Максимум равен 42',
            check: (output) => output.trim() === '42'
          }
        ],
        solution: `let numbers = [15, 7, 23, 9, 42, 18, 3];
let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log(max);`
      },
      {
        id: 'arrays-4',
        level: 2,
        title: 'Подсчёт пятёрок',
        description: `Дан массив оценок: [3, 5, 4, 5, 2, 5, 4, 5, 3]

Посчитай, сколько раз встречается оценка **5**.

Ответ должен быть: 4`,
        hint: 'Создай счётчик и увеличивай его, когда находишь 5',
        coins: 2,
        template: `let grades = [3, 5, 4, 5, 2, 5, 4, 5, 3];
let count = 0;

// Посчитай сколько пятёрок

console.log(count);`,
        tests: [
          {
            name: 'Количество пятёрок равно 4',
            check: (output) => output.trim() === '4'
          }
        ],
        solution: `let grades = [3, 5, 4, 5, 2, 5, 4, 5, 3];
let count = 0;

for (let i = 0; i < grades.length; i++) {
  if (grades[i] === 5) {
    count = count + 1;
  }
}

console.log(count);`
      },
      {
        id: 'arrays-5',
        level: 3,
        title: 'Реверс массива',
        description: `Дан массив: [1, 2, 3, 4, 5]

Разверни его **задом наперёд** БЕЗ использования метода .reverse().

Выведи каждый элемент перевёрнутого массива на новой строке.
Результат: 5, 4, 3, 2, 1`,
        hint: 'Можно пройтись циклом с конца массива к началу (i = length-1, i >= 0)',
        coins: 3,
        template: `let arr = [1, 2, 3, 4, 5];

// Выведи элементы в обратном порядке
`,
        tests: [
          {
            name: 'Выводит числа в обратном порядке',
            check: (output) => {
              const expected = [5, 4, 3, 2, 1].join('\n')
              return output.trim() === expected
            }
          }
        ],
        solution: `let arr = [1, 2, 3, 4, 5];

for (let i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}`
      },
      {
        id: 'arrays-6',
        level: 3,
        title: 'Чётные числа',
        description: `Дан массив: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

Выведи только **чётные** числа из массива.

Чётное число делится на 2 без остатка.
Результат: 2, 4, 6, 8, 10`,
        hint: 'Используй оператор % (остаток от деления). Если число % 2 === 0, оно чётное',
        coins: 3,
        template: `let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Выведи только чётные числа
`,
        tests: [
          {
            name: 'Выводит чётные числа',
            check: (output) => {
              const expected = [2, 4, 6, 8, 10].join('\n')
              return output.trim() === expected
            }
          }
        ],
        solution: `let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}`
      }
    ]
  },
  {
    id: 'functions',
    title: 'Функции',
    emoji: '⚡',
    description: 'Создавай свои команды в коде',
    color: '#A855F7',
    gradient: 'linear-gradient(135deg, #A855F7 0%, #6366F1 100%)',
    theory: {
      title: 'Функции — твои суперспособности ⚡',
      sections: [
        {
          title: 'Что такое функция?',
          content: `**Функция** — это как рецепт или инструкция, которую можно использовать много раз.

Ты один раз пишешь код функции, а потом вызываешь её сколько угодно раз!

Это экономит время и делает код понятнее 🧹`,
          code: `// Создаём функцию
function sayHello() {
  console.log("Привет, мир!");
}

// Вызываем её сколько угодно раз
sayHello(); // Привет, мир!
sayHello(); // Привет, мир!
sayHello(); // Привет, мир!`
        },
        {
          title: 'Параметры — входные данные',
          content: `Функции могут принимать **параметры** — это данные, которые ты передаёшь функции при вызове.

Параметры указываются в круглых скобках при создании функции.`,
          code: `// Функция с параметром name
function greet(name) {
  console.log("Привет, " + name + "!");
}

// Вызываем с разными именами
greet("Аня");    // Привет, Аня!
greet("Максим"); // Привет, Максим!
greet("Робот");  // Привет, Робот!

// Можно несколько параметров
function add(a, b) {
  console.log(a + b);
}

add(2, 3); // 5
add(10, 20); // 30`
        },
        {
          title: 'Return — возврат результата',
          content: `Функция может не просто что-то делать, а **возвращать результат** с помощью слова **return**.

После return функция заканчивает работу и отдаёт значение туда, откуда её вызвали.`,
          code: `// Функция, которая возвращает результат
function multiply(a, b) {
  return a * b;
}

// Сохраняем результат в переменную
let result = multiply(4, 5);
console.log(result); // 20

// Можно использовать сразу
console.log(multiply(3, 3)); // 9

// Можно использовать в вычислениях
let total = multiply(2, 3) + multiply(4, 5);
console.log(total); // 6 + 20 = 26`
        },
        {
          title: 'Зачем нужны функции?',
          content: `Функции делают код:
• **Короче** — не нужно копировать один и тот же код
• **Понятнее** — у каждой части есть своё имя
• **Надёжнее** — исправил в одном месте — исправилось везде

Профессиональные программисты разбивают всю программу на функции! 🏗️`,
          code: `// Без функций — много повторений 😫
console.log("2 в квадрате = " + (2 * 2));
console.log("3 в квадрате = " + (3 * 3));
console.log("4 в квадрате = " + (4 * 4));

// С функцией — красиво и удобно! 😎
function square(n) {
  return n * n;
}

console.log("2 в квадрате = " + square(2));
console.log("3 в квадрате = " + square(3));
console.log("4 в квадрате = " + square(4));`
        }
      ]
    },
    tasks: [
      {
        id: 'functions-1',
        level: 1,
        title: 'Функция сложения',
        description: `Напиши функцию **add(a, b)**, которая принимает два числа и **возвращает** их сумму.

Затем выведи результат вызова add(5, 3).

Ответ: 8`,
        hint: 'Используй return a + b внутри функции',
        coins: 1,
        template: `// Создай функцию add
function add(a, b) {
  // Верни сумму a и b
}

// Выведи результат
console.log(add(5, 3));`,
        tests: [
          {
            name: 'add(5, 3) возвращает 8',
            check: (output) => output.trim() === '8'
          }
        ],
        solution: `function add(a, b) {
  return a + b;
}

console.log(add(5, 3));`
      },
      {
        id: 'functions-2',
        level: 1,
        title: 'Приветственная функция',
        description: `Создай функцию **greet(name)**, которая выводит приветствие в формате:
"Привет, [имя]!"

Вызови её для имени "Аня".

Результат: Привет, Аня!`,
        hint: 'Используй console.log("Привет, " + name + "!")',
        coins: 1,
        template: `// Создай функцию greet
function greet(name) {
  // Выведи приветствие
}

// Вызови функцию
greet("Аня");`,
        tests: [
          {
            name: 'Выводит "Привет, Аня!"',
            check: (output) => output.trim() === 'Привет, Аня!'
          }
        ],
        solution: `function greet(name) {
  console.log("Привет, " + name + "!");
}

greet("Аня");`
      },
      {
        id: 'functions-3',
        level: 2,
        title: 'Проверка на чётность',
        description: `Напиши функцию **isEven(n)**, которая возвращает:
- **true**, если число чётное
- **false**, если число нечётное

Выведи результаты для чисел 4 и 7.`,
        hint: 'Число чётное, если n % 2 === 0',
        coins: 2,
        template: `function isEven(n) {
  // Верни true если число чётное, иначе false
}

console.log(isEven(4)); // должно быть true
console.log(isEven(7)); // должно быть false`,
        tests: [
          {
            name: 'Правильно определяет чётность',
            check: (output) => {
              const lines = output.trim().split('\n')
              return lines[0] === 'true' && lines[1] === 'false'
            }
          }
        ],
        solution: `function isEven(n) {
  return n % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));`
      },
      {
        id: 'functions-4',
        level: 2,
        title: 'Калькулятор оценок',
        description: `Напиши функцию **getGrade(score)**, которая возвращает оценку по баллам:
- 90-100: "A"
- 70-89: "B"  
- 50-69: "C"
- меньше 50: "F"

Выведи оценки для баллов 95, 75, 55, 30.`,
        hint: 'Используй if-else if-else для проверки условий',
        coins: 2,
        template: `function getGrade(score) {
  // Верни оценку на основе баллов
}

console.log(getGrade(95));
console.log(getGrade(75));
console.log(getGrade(55));
console.log(getGrade(30));`,
        tests: [
          {
            name: 'Правильно определяет оценки',
            check: (output) => {
              const lines = output.trim().split('\n')
              return lines[0] === 'A' && lines[1] === 'B' && 
                     lines[2] === 'C' && lines[3] === 'F'
            }
          }
        ],
        solution: `function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 50) {
    return "C";
  } else {
    return "F";
  }
}

console.log(getGrade(95));
console.log(getGrade(75));
console.log(getGrade(55));
console.log(getGrade(30));`
      },
      {
        id: 'functions-5',
        level: 3,
        title: 'Среднее арифметическое',
        description: `Напиши функцию **average(arr)**, которая принимает массив чисел и **возвращает** их среднее арифметическое.

Среднее = сумма всех чисел / количество чисел

Выведи среднее для массива [2, 4, 6, 8].
Ответ: 5`,
        hint: 'Сначала найди сумму всех элементов циклом, потом раздели на arr.length',
        coins: 3,
        template: `function average(arr) {
  // Найди сумму всех элементов
  // Раздели на количество элементов
  // Верни результат
}

console.log(average([2, 4, 6, 8]));`,
        tests: [
          {
            name: 'Среднее [2, 4, 6, 8] равно 5',
            check: (output) => output.trim() === '5'
          }
        ],
        solution: `function average(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum / arr.length;
}

console.log(average([2, 4, 6, 8]));`
      },
      {
        id: 'functions-6',
        level: 3,
        title: 'Угадай число',
        description: `Напиши функцию **guess(number)**, которая сравнивает переданное число с загаданным (42) и возвращает:
- "мало" — если число меньше загаданного
- "много" — если число больше загаданного  
- "угадал!" — если число равно загаданному

Выведи результаты для чисел 20, 50, 42.`,
        hint: 'Используй if-else if-else для сравнения с числом 42',
        coins: 3,
        template: `let secret = 42;

function guess(number) {
  // Сравни number с secret
  // Верни "мало", "много" или "угадал!"
}

console.log(guess(20));
console.log(guess(50));
console.log(guess(42));`,
        tests: [
          {
            name: 'Правильно угадывает',
            check: (output) => {
              const lines = output.trim().split('\n')
              return lines[0] === 'мало' && lines[1] === 'много' && 
                     lines[2] === 'угадал!'
            }
          }
        ],
        solution: `let secret = 42;

function guess(number) {
  if (number < secret) {
    return "мало";
  } else if (number > secret) {
    return "много";
  } else {
    return "угадал!";
  }
}

console.log(guess(20));
console.log(guess(50));
console.log(guess(42));`
      }
    ]
  }
]

export const rewards = [
  { id: 1, name: 'Золотое яблоко', emoji: '🍎', rarity: 'common' },
  { id: 2, name: 'Шоколадка', emoji: '🍫', rarity: 'common' },
  { id: 3, name: 'Кекс', emoji: '🧁', rarity: 'common' },
  { id: 4, name: 'Пончик', emoji: '🍩', rarity: 'common' },
  { id: 5, name: 'Мороженое', emoji: '🍦', rarity: 'uncommon' },
  { id: 6, name: 'Пицца', emoji: '🍕', rarity: 'uncommon' },
  { id: 7, name: 'Арбуз', emoji: '🍉', rarity: 'uncommon' },
  { id: 8, name: 'Торт', emoji: '🎂', rarity: 'rare' },
  { id: 9, name: 'Радужный леденец', emoji: '🍭', rarity: 'rare' },
  { id: 10, name: 'Звёздный кристалл', emoji: '💎', rarity: 'legendary' },
  { id: 11, name: 'Единорог', emoji: '🦄', rarity: 'legendary' },
  { id: 12, name: 'Ракета', emoji: '🚀', rarity: 'legendary' },
]
