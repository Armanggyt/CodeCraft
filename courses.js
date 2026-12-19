const courses = {};
const output = "Արտածում|Output|Вывод",
  variable = "Փոփոխականներ|Variables|Переменные",
  syntax = "Գտիր սխալը|Find the bug|Найди ошибку";
const quote =
  "Տեքստը գրիր նույն տեսակի չակերտների միջև։|Enclose text in matching quotes.|Заключи текст в парные кавычки.";
const printTip =
  "print() ֆունկցիան էկրանին ցույց է տալիս փակագծերի մեջ գրված արժեքը։|print() displays the value inside its parentheses.|print() выводит значение в скобках.";
const assign =
  "Փոփոխականին արժեք ենք տալիս = նշանով։ Օգտագործելուց առաջ այն պետք է սահմանել։|Use = to assign a value. Define a variable before reading it.|Знак = присваивает значение. Сначала задай переменную.";
const colon =
  "Պայմանից կամ ցիկլից հետո դիր երկու կետ, իսկ հաջորդ տողը գրիր ներսից։|End a condition or loop header with a colon and indent its body.|После условия или цикла поставь двоеточие и добавь отступ в теле.";
const loop =
  "range(n) ստեղծում է հաջորդականություն՝ 0-ից մինչև n-1։|range(n) counts from 0 through n-1.|range(n) задаёт числа от 0 до n-1.";
const list =
  "Ցանկի տարրերը բաժանվում են ստորակետերով։ Առաջին տարրի դիրքը 0 է։|Separate list items with commas. The first index is 0.|Разделяй элементы запятыми. Первый индекс равен 0.";
const fn =
  "def-ը սահմանում է ֆունկցիա։ return-ը կանչի տեղը վերադարձնում է արժեք։|def defines a function. return sends a value back to the caller.|def создаёт функцию. return возвращает значение при вызове.";
function fill(tip, template, ...choices) {
  return { type: "fill", tip, template, choices, answer: template.replace("___", choices[0]) };
}
function order(tip, answer) {
  return { type: "order", tip, answer };
}
function edit(tip, answer, out, start = "") {
  return { type: "edit", tip, answer, out, start };
}
function lesson(title, ...steps) {
  return { kind: "lesson", title, steps };
}
function bug(...args) {
  return { kind: "bug", title: syntax, steps: [edit(...args)] };
}
function project(title, ...steps) {
  return { kind: "project", title, steps };
}
function unit(name, ...levels) {
  return { name, levels: [...levels, { kind: "chest", title: "Պարգևատուփ|Reward chest|Сундук" }] };
}
const hello = "Առաջին ծրագիրը|First program|Первая программа",
  greet = "Ողջույնի ծրագիր|Greeting app|Приветствие";
courses.Python = [
  unit(
    "Python-ի հիմունքներ|Python basics|Основы Python",
    lesson(
      hello,
      fill(printTip, '___("Hello!")', "print", "show", "write"),
      fill(quote, "print(___)", '"Hello!"', "Hello!", '"Hello!'),
    ),
    lesson(
      variable,
      fill(assign, 'name ___ "Alex"', "=", "==", "+"),
      order(assign, 'name = "Alex"\nprint(name)'),
    ),
    bug(quote, 'print("CodeCraft")', "CodeCraft", 'print("CodeCraft)'),
    lesson(
      "Թվեր և գործողություններ|Arithmetic|Арифметика",
      fill(
        "Երկու թվի արտադրյալը հաշվելու համար օգտագործիր աստղանիշ։|Multiply two numbers with an asterisk.|Для умножения используй звёздочку.",
        "print(4 ___ 3)",
        "*",
        "+",
        "/",
      ),
      order(assign, "x = 4\ny = x * 3\nprint(y)"),
    ),
    project(
      greet,
      order(assign, 'name = "Ada"\nprint(name)'),
      edit(
        'Միացրու "Hi, " տեքստը և name փոփոխականը + նշանով ու արտածիր արդյունքը։|Join "Hi, " and name using +, then print the result.|Соедини "Hi, " и name знаком + и выведи результат.',
        'name = "Ada"\nprint("Hi, " + name)',
        "Hi, Ada",
        'name = "Ada"\n',
      ),
    ),
  ),
  unit(
    "Պայմաններ և ցիկլեր|Conditions and loops|Условия и циклы",
    lesson(
      "Պայմաններ|Conditions|Условия",
      fill(colon, 'if 5 > 2___\n    print("OK")', ":", ";", "."),
      order(colon, 'score = 10\nif score > 5:\n    print("Win")'),
    ),
    bug(colon, 'if 3 > 1:\n    print("Yes")', "Yes", 'if 3 > 1\n    print("Yes")'),
    lesson(
      "Կրկնություն|Repetition|Повторение",
      fill(loop, "for i in ___(3):\n    print(i)", "range", "print", "int"),
      order(colon, "n = 3\nfor i in range(n):\n    print(i)"),
    ),
    bug(loop, "for i in range(3):\n    print(i)", "0\n1\n2", "for i in range(2):\n    print(i)"),
    project(
      "Հաշվիչ|Counter|Счётчик",
      order(loop, "n = 3\nfor i in range(n):\n    print(i)"),
      edit(
        "Յուրաքանչյուր քայլում արտածիր i-ից մեկով մեծ թիվ։|Print one more than i on each step.|Каждый раз выводи число на единицу больше i.",
        "for i in range(3):\n    print(i + 1)",
        "1\n2\n3",
        "for i in range(3):\n    ",
      ),
    ),
  ),
  unit(
    "Ցանկեր և ֆունկցիաներ|Lists and functions|Списки и функции",
    lesson(
      "Ցանկեր|Lists|Списки",
      fill(list, "items = [1___ 2, 3]", ",", ";", "."),
      order(list, "items = [1, 2]\nprint(items[0])"),
    ),
    bug(list, "a = [7, 9]\nprint(a[0])", "7", "a = [7, 9]\nprint(a[1])"),
    lesson(
      "Ֆունկցիաներ|Functions|Функции",
      fill(fn, "___ double(x):\n    return x * 2", "def", "fun", "if"),
      order(fn, "def double(x):\n    return x * 2\nprint(double(5))"),
    ),
    project(
      "Կրկնապատկիչ|Doubler|Удвоитель",
      order(fn, "def double(x):\n    return x * 2\nprint(double(4))"),
      edit(
        "Արտածիր double ֆունկցիայի արդյունքը a ցանկի առաջին տարրի համար։|Print the result of calling double on the first item of a.|Выведи результат вызова double для первого элемента a.",
        "def double(x):\n    return x * 2\na = [6, 8]\nprint(double(a[0]))",
        "12",
        "def double(x):\n    return x * 2\na = [6, 8]\n",
      ),
    ),
  ),
];
const select =
  "SELECT-ից հետո նշիր սյունակը, FROM-ից հետո՝ աղյուսակը։|Put the column after SELECT and the table after FROM.|После SELECT укажи столбец, после FROM — таблицу.";
const where =
  "WHERE-ը թողնում է պայմանին համապատասխանող տողերը։ Ընտրիր 10-ից բարձր միավորները։|WHERE filters rows. Select scores above 10.|WHERE фильтрует строки. Выбери баллы больше 10.";
courses.SQL = [
  unit(
    "SQL հարցումներ|SQL queries|Запросы SQL",
    lesson(
      "Տվյալների ընտրություն|Select data|Выбор данных",
      fill(select, "___ name FROM users;", "SELECT", "GET", "READ"),
      order(select, "SELECT name\nFROM users;"),
    ),
    bug(select, "SELECT name FROM users;", "Ada\nAlex", "SELECT name FORM users;"),
    lesson(
      "Ֆիլտրում|Filtering|Фильтрация",
      fill(where, "SELECT name FROM users ___ score > 10;", "WHERE", "FROM", "IN"),
    ),
    project(
      "Լավագույնները|Top players|Лидеры",
      order(where, "SELECT name\nFROM users\nWHERE score > 10;"),
      edit(where, "SELECT name FROM users WHERE score > 10;", "Ada", "SELECT name FROM users\n"),
    ),
  ),
];
const tags =
  "Փակող թեգը սկսվում է </ նշաններով և կրկնում է բացող թեգի անունը։|Closing tags start with </ and repeat the tag name.|Закрывающий тег начинается с </ и повторяет имя тега.";
const css =
  "CSS-ում գույնը նշվում է color հատկությամբ։ h1 վերնագիրը դարձրու կարմիր (red)։|Use the CSS color property to make the h1 heading red.|Свойство color задаёт цвет. Сделай заголовок h1 красным (red).";
courses["HTML & CSS"] = [
  unit(
    "Վեբ էջի կառուցում|Build a web page|Создание страницы",
    lesson(
      "Թեգեր|Tags|Теги",
      fill(tags, "<h1>Hi<___h1>", "/", "!", "#"),
      order(tags, "<main>\n  <h1>Hi</h1>\n</main>"),
    ),
    bug(tags, "<p>Hello</p>", "Hello", "<p>Hello</h1>"),
    lesson("Ոճեր|Styles|Стили", fill(css, "h1 { ___: red; }", "color", "size", "text")),
    project(
      "Անձնական էջ|Personal page|Личная страница",
      order(tags, "<main>\n  <h1>Ada</h1>\n</main>"),
      edit(
        css,
        "<style>h1 { color: red; }</style>\n<h1>Ada</h1>",
        "Ada",
        "<style>h1 {  }</style>\n<h1>Ada</h1>",
      ),
    ),
  ),
];
for (const [lang, cmd, code] of [
  ["TypeScript", "console.log", '___("Hi");'],
  ["Rust", "println!", 'fn main() {\n    ___("Hi");\n}'],
  ["C", "printf", '#include <stdio.h>\nint main() {\n    ___("Hi");\n}'],
  ["C++", "std::cout", '#include <iostream>\nint main() {\n    ___ << "Hi";\n}'],
  ["C#", "System.Console.WriteLine", '___("Hi");'],
  ["Swift", "print", '___("Hi")'],
  ["Kotlin", "println", 'fun main() {\n    ___("Hi")\n}'],
  [
    "Java",
    "System.out.println",
    'class Main {\n    public static void main(String[] args) {\n        ___("Hi");\n    }\n}',
  ],
  ["Dart", "print", 'void main() {\n    ___("Hi");\n}'],
]) {
  const hint = `Տեքստ արտածելու համար օգտագործիր ${cmd}։|Use ${cmd} to display text.|Для вывода текста используй ${cmd}.`;
  courses[lang] = [
    unit(
      hello,
      lesson(output, fill(hint, code, cmd, "displayText", "showText")),
      bug(quote, code.replace("___", cmd), "Hi", code.replace("___", cmd).replace('Hi"', "Hi")),
    ),
  ];
}

if (typeof module !== "undefined") module.exports = courses;
