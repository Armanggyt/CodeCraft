// Each example uses different values from the exercise. Narration follows the prose.
const lessons = {
  print: [
    "Արդյունքը էկրանին|Displaying a result|Вывод на экран",
    'print("Welcome")',
    "Welcome",
    "Արի միասին գրենք քո առաջին ծրագիրը։ Ծրագիրը հրահանգների մի շարք է, որը համակարգիչը կատարում է հերթով։ Եթե ուզում ես էկրանին մի բառ տեսնել, քեզ կօգնի print ֆունկցիան։ Ֆունկցիան անուն ունեցող գործողություն է։¶Նայիր օրինակին։ Նախ փոքրատառերով գրում ենք print։ Հետո փակագծերի մեջ գրում ենք մեր բառը և երկու կողմից դնում չակերտներ։ Ու ահա էկրանին երևում է միայն բառը։",
    "Let's write your first program together! A program is a series of instructions. Imagine you'd like a word to appear on the screen. That's where the print function comes in. A function is an action with a name.¶Have a look at our example. We write print in lowercase and put the word in quotes inside the parentheses. And there it is! Just the word Welcome, without the quotes.",
    "Давай вместе напишем твою первую программу! Программа состоит из команд. Представь, что ты хочешь вывести на экран одно слово. В этом нам поможет функция print. Функция — это действие, у которого есть имя.¶Посмотри на пример. Пишем print строчными буквами. В скобках пишем слово и с обеих сторон ставим кавычки. Вот и всё! На экране появится только само слово.",
  ],
  quotes: [
    "Տեքստ և չակերտներ|Text and quotes|Строки и кавычки",
    'print("Blue sky")',
    "Blue sky",
    "Նայիր այս երկու բառերին։ Նրանց միջև մի փոքրիկ բացատ կա։ Ծրագրի համար այս ամենը մի տող է։ Տողը կարող է պարունակել տառեր, թվեր ու բացատներ։¶Ինչպե՞ս է համակարգիչն իմանում, թե որտեղ է տողն ավարտվում։ Դրա համար էլ կան չակերտները։ Մի հատ դնում ենք սկզբում, մի հատ էլ՝ վերջում։ Միայն հիշիր, որ երկուսն էլ նույն տեսակի պետք է լինեն։",
    "See those two words with a little space between them? Together they form a string. A string can include letters, numbers and spaces.¶How does the computer know where the string ends? That's what the quotes are for. Put one at the start and a matching one at the end.",
    "Видишь два слова и маленький пробел между ними? Вместе они образуют строку. В ней могут быть буквы, цифры и пробелы.¶А как компьютер узнает, где строка заканчивается? Вот для чего нужны кавычки. Поставь одну в начале и такую же в конце.",
  ],
  variable: [
    "Անուն տանք արժեքին|Naming a value|Имя для значения",
    'city = "Gyumri"\nprint(city)',
    "Gyumri",
    "Պատկերացրու մի փոքրիկ տուփ։ Վրան պիտակ կա։ Պիտակը փոփոխականի անունն է, իսկ ներսում պահում ենք նրա արժեքը։ Հավասարության նշանից ձախ գրում ենք անունը, աջ կողմում՝ արժեքը։¶Արի նայենք մեր օրինակին։ Առաջին տողում պահել ենք քաղաքի անունը։ Երկրորդում գրել ենք փոփոխականի անունն առանց չակերտների։ Ծրագիրը բացում է մեր տուփն ու գտնում քաղաքի անունը՝ Գյումրի։",
    "Think of a labelled box. Its label is the variable name and its contents are the value. Write the value on the right of the equals sign and the name on the left.¶The first line stores a city. The second uses the variable without quotes, so the program looks up the stored value and prints Gyumri.",
    "Представь коробку с этикеткой. Этикетка — имя переменной, а содержимое — значение. Справа от знака равенства пишем значение, слева — имя.¶Первая строка сохраняет город. Во второй имя переменной написано без кавычек. Поэтому программа находит значение и выводит название города.",
  ],
  sequence: [
    "Հրամանների հերթականությունը|Execution order|Порядок команд",
    "price = 5\ntotal = price * 2\nprint(total)",
    "10",
    "Արի տողերը կարդանք վերևից ներքև։ Համակարգիչն էլ հենց այդպես է անում։ Մինչև փոփոխականից օգտվելը պետք է նրան արժեք տանք։¶Մեկ ապրանքի գինը հինգ է։ Երկուսի գինը հաշվելու համար հինգը բազմապատկում ենք երկուսով։ Ստացանք տասը։ Հիմա պատկերացրու, որ վերջին տողը տանենք սկիզբ։ Այդ պահին գումարը դեռ չենք հաշվել, ու ծրագիրը չի իմանա, թե ինչ ցույց տա։",
    "Instructions run from top to bottom. A variable must have a value before another line reads it.¶First we set the price to five. Next we calculate the total for two items. Finally we display ten. Moving the last line to the top would try to read a total that does not exist yet.",
    "Команды выполняются сверху вниз. Сначала нужно задать значение переменной и только потом читать его.¶Сначала сохраняем цену пять. Затем считаем стоимость двух товаров. В конце выводим десять. Если перенести последнюю команду в начало, итог ещё не будет известен.",
  ],
  math: [
    "Ինչպես հաշվել|Arithmetic|Вычисления",
    "print(2 * 6)",
    "12",
    "Եկ միասին մի փոքր հաշվենք։ Թվերը գրում ենք առանց չակերտների։ Գումարելու համար դնում ենք գումարման նշան, բազմապատկելու համար՝ աստղանիշ, իսկ բաժանելու համար՝ թեք գիծ։¶Նայիր փակագծերի մեջ։ Երկու անգամ վեց։ Ճիշտ է, ստացվում է տասներկու։ Համակարգիչը նախ հաշվում է արտահայտության արժեքը, հետո միայն ցույց է տալիս պատասխանը։",
    "Write numbers without quotes to calculate with them. A plus adds, an asterisk multiplies and a slash divides.¶An expression inside the parentheses is evaluated first. Two times six becomes twelve, then print displays the result.",
    "Для вычислений пишем числа без кавычек. Плюс складывает, звёздочка умножает, а косая черта делит.¶Сначала вычисляется выражение в скобках. Дважды шесть даёт двенадцать, и только потом функция выводит результат.",
  ],
  join: [
    "Միացնենք երկու տող|Joining strings|Соединяем строки",
    'city = "Paris"\nprint("City: " + city)',
    "City: Paris",
    "Գումարման նշանը մի հետաքրքիր հատկություն էլ ունի։ Երբ երկու կողմերում տեքստ է, այն իրար է միացնում այդ երկու տողերը։ Մեկը կարող է լինել չակերտների մեջ գրված բառ, մյուսը՝ փոփոխականում պահված տեքստ։¶Նայիր, թե ինչպես ենք քաղաքի անվանը պիտակ ավելացրել։ Նկատեցի՞ր առաջին տեքստի վերջի փոքրիկ բացատը։ Առանց դրա պիտակն ու քաղաքի անունը կկպչեին իրար։",
    "When both sides of a plus are strings, it joins them. One part can be quoted text and the other a variable that holds text.¶Here we attach a label to a city. Notice the space before the closing quote. Without it the label and the city would run together.",
    "Если по обе стороны плюса стоят строки, он их соединяет. Первая часть может быть текстом в кавычках, а вторая — переменной с текстом.¶В примере к названию города добавляется подпись. Пробел перед закрывающей кавычкой отделяет подпись от названия.",
  ],
  condition: [
    "Երբ է աշխատում պայմանը|How conditions work|Как работает условие",
    'points = 8\nif points > 6:\n    print("Go")',
    "Go",
    "Պատկերացրու, որ խաղի հաջորդ փուլ անցնելու համար վեցից ավելի միավոր է պետք։ Սա պայման է։ if բառից հետո գրում ենք այն պայմանը, որը ուզում ենք ստուգել։ Մեծի նշանով տեսնում ենք՝ ձախ թիվը մեծ է արդյոք աջից։¶Վերջում դնում ենք երկու կետ։ Հաջորդ տողը սկսում ենք չորս բացատով։ Մենք ութ միավոր ունենք։ Ութը մեծ է վեցից, ուրեմն հրահանգը կկատարվի։ Իսկ չորս միավորի դեպքում էկրանը դատարկ կմնար։",
    "Use a condition to run an instruction only in certain cases. After if we write a test. The greater than symbol checks if the left number is larger.¶End the test with a colon and indent the next line by four spaces. Eight is greater than six so we see Go. A score of four would leave the screen blank.",
    "Условие позволяет выполнить действие только в нужном случае. После if пишем проверку. Знак больше проверяет, больше ли левое число правого.¶В конце ставим двоеточие. Следующую строку начинаем с четырёх пробелов. Восемь больше шести, поэтому команда выполнится. При четырёх баллах экран останется пустым.",
  ],
  loop: [
    "Կրկնվող քայլեր|Repeating steps|Повторение действий",
    "for k in range(4):\n    print(k)",
    "0\n1\n2\n3",
    "Արի նույն գործողությունը կատարենք չորս անգամ։ Դրա համար մեզ կօգնի ցիկլը։ Մենք ասում ենք, թե քանի քայլ է պետք, իսկ ամեն քայլում փոփոխականը ստանում է հաջորդ թիվը։¶Հաշվենք միասին։ Զրո, մեկ, երկու, երեք։ Ահա և չորս քայլը։ Չորսն արդեն սահմանն է, դրա համար էլ այն չենք տեսնում։ Երկու կետից հետո բացատներով սկսվող տողը կատարվում է ամեն քայլում։",
    "Let's repeat an action four times. A loop is just the thing for that. We choose the number of steps, and the loop variable gets a new number each time.¶Let's count together. Zero, one, two, three. There are our four steps! Four is the limit, so we stop just before it. The indented line runs on every step.",
    "Давай повторим одно действие четыре раза. Здесь нам пригодится цикл. Мы задаём число шагов, а переменная на каждом шаге получает очередное число.¶Посчитаем вместе. Ноль, один, два, три. Вот и все четыре шага! Четыре — это граница, поэтому мы останавливаемся перед ней. Строка с отступом выполняется на каждом шаге.",
  ],
  counter: [
    "Հաշվել մեկից|Counting from one|Счёт с единицы",
    "for k in range(2):\n    print(k + 1)",
    "1\n2",
    "Իսկ եթե ուզում ենք հաշվել մեկի՞ց։ Մի փոքրիկ հնարք կա։ Կարող ենք փոխել այն թիվը, որը երևում է էկրանին։ Քայլերի քանակը նույնը կմնա։¶Առաջին քայլում ունենք զրո։ Ավելացնենք մեկ ու կստանանք մեկ։ Հաջորդ քայլում մեկին ավելացնենք մեկ։ Ահա և երկուսը։ Նկատիր, որ գումարումը գրել ենք հենց արտածման փակագծերում։",
    "The number of steps and the value displayed are separate. We can change the output without changing the loop length.¶At step zero we add one and display one. At step one we add one and display two. We put the addition inside the print call.",
    "Число шагов и выводимое значение — разные вещи. Можно изменить вывод, сохранив длину цикла.¶На первом шаге к нулю прибавляем один и выводим единицу. На втором прибавляем один к единице и получаем два. Сложение происходит внутри вызова print.",
  ],
  list: [
    "Ցանկի տարրերը|List elements|Элементы списка",
    'colors = ["red", "blue"]\nprint(colors[1])',
    "blue",
    "Արի մի քանի գույն պահենք նույն անունով։ Դրա համար մեզ պետք է ցանկ։ Գույների անունները գրում ենք քառակուսի փակագծերում և բաժանում ստորակետով։ Ցանկը հիշում է դրանց հերթականությունը։¶Գույնի դիրքը կոչվում է ինդեքս։ Առաջին գույնի ինդեքսը զրո է, իսկ երկրորդինը՝ մեկ։ Հիմա նայիր երկրորդ տողին։ Փակագծերում մեկ է, ուրեմն կտեսնենք երկրորդ գույնը՝ կապույտը։",
    "A list stores several values under one name. Put the values inside square brackets and separate them with commas. Their order is preserved.¶A position is called an index. The first index is zero and the second is one. Writing one in brackets after the list name retrieves the second color.",
    "Список хранит несколько значений под одним именем. Значения записывают в квадратных скобках через запятую. Их порядок сохраняется.¶Позицию называют индексом. Первый индекс равен нулю, второй — единице. Единица в квадратных скобках после имени списка выбирает второй цвет.",
  ],
  func: [
    "Ինչ է ֆունկցիան|Defining a function|Создание функции",
    "def add_one(x):\n    return x + 1\nprint(add_one(4))",
    "5",
    "Երբ մի քանի հրահանգ հաճախ ենք օգտագործում, կարող ենք դրանք հավաքել մի տեղ ու անուն տալ։ Այդպես ստեղծում ենք ֆունկցիա։ Սկսում ենք def բառից։ Հետո գրում ենք անունը, իսկ փակագծերում նշում ենք մուտքային արժեքի անունը։¶Արի փորձենք։ Կանչում ենք մեր ֆունկցիան ու նրան տալիս ենք չորս թիվը։ Ներսում դրան ավելանում է մեկ։ return հրահանգը վերադարձնում է հինգ։ Իսկ print ֆունկցիան այդ հինգը ցույց է տալիս էկրանին։",
    "A function groups instructions under a reusable name. Start the definition with def and put the input name in parentheses.¶The function runs when called. We pass in four and add one inside. Return sends five back to the caller. The outer print function displays it.",
    "Функция объединяет команды под именем для повторного использования. Определение начинается со слова def. В скобках пишут имя входного значения.¶Функция выполняется при вызове. Передаём четыре и прибавляем один. Команда return возвращает пять, а внешняя функция выводит результат.",
  ],
  compose: [
    "Ներսից դեպի դուրս|Inside out|Изнутри наружу",
    "def square(n):\n    return n * n\nnums = [3, 7]\nprint(square(nums[0]))",
    "9",
    "Այսքան փակագիծը սկզբում կարող է շփոթեցնել։ Արի սկսենք ամենաներսից։ Մի գործողության արդյունքը դառնում է հաջորդի մուտքային արժեքը։¶Նախ ընտրում ենք ցանկի առաջին թիվը՝ երեքը։ Հետո հաշվում ենք դրա քառակուսին։ Երեք անգամ երեքը ինն է։ Մնաց միայն ստացված թիվը փոխանցել արտածման ֆունկցիային։",
    "When calls are nested, evaluate the innermost expression first. Its value becomes the input to the next function.¶First select the first item, three. The square function multiplies three by itself. The returned nine goes into the print function.",
    "При вложенных вызовах начинаем с самого внутреннего выражения. Его значение становится входом для следующей функции.¶Сначала берём первый элемент списка, три. Функция возводит три в квадрат. Полученное число девять передаётся функции вывода.",
  ],
  select: [
    "Ընթերցենք աղյուսակը|Reading a table|Чтение таблицы",
    "SELECT title\nFROM books;",
    "Dune\nSolaris",
    "Պատկերացրու մի գրադարան, որտեղ գրքերը գրանցված են աղյուսակում։ Յուրաքանչյուր տողում մեկ գիրք է։ Սյունակներում վերնագիրն է, հեղինակը և մյուս տվյալները։ Իսկ մենք ուզում ենք տեսնել միայն վերնագրերը։¶Արի գրենք մեր հարցումը։ SELECT բառից հետո գրում ենք սյունակի անունը, իսկ FROM բառից հետո՝ աղյուսակի անունը։ Վերջում կետ ստորակետ ենք դնում։ Ահա և երկու գրքերի վերնագրերը։",
    "Imagine a table of books. Each row is a book and the columns store the title, author and other details. A query can retrieve one column.¶Write the column name after SELECT and the table name after FROM. A semicolon ends the statement. Here we get two titles without the authors.",
    "Представь таблицу книг. Каждая строка — книга, а столбцы хранят название, автора и другие сведения. Запрос может выбрать один столбец.¶После SELECT укажи столбец, после FROM таблицу. В конце поставь точку с запятой. Получаем два названия без авторов.",
  ],
  where: [
    "Տողերի ընտրություն|Filtering rows|Отбор строк",
    "SELECT title FROM books\nWHERE pages > 200;",
    "Dune",
    "Հիմա եկ ընտրենք միայն այն գրքերը, որոնք երկու հարյուրից ավելի էջ ունեն։ Աղյուսակի անունից հետո գրում ենք WHERE բառը և մեր պայմանը։ Ծրագիրը տողերը մեկ առ մեկ ստուգում է ու պահում միայն պայմանին համապատասխանողները։¶Մի գիրքը երեք հարյուր էջ ունի, մյուսը՝ ուղիղ երկու հարյուր։ Ի՞նչ ես կարծում, երկուսն էլ կտեսնե՞նք։ Միայն առաջինը։ Չէ՞ որ երկու հարյուրը հավասար է մեր սահմանին, իսկ մենք ավելի մեծ թիվ էինք ուզում։",
    "Add a WHERE condition after the table name to filter rows. The database checks each row and keeps only the matches.¶Suppose one book has three hundred pages and another has two hundred. We want more than two hundred pages. The second book is excluded because equal is not greater.",
    "Чтобы отобрать строки, после имени таблицы добавь условие WHERE. База проверит каждую строку и оставит подходящие.¶В одной книге триста страниц, в другой двести. Выбираем книги, где больше двухсот страниц. Вторая не подходит, поскольку равенство не считается превышением.",
  ],
  tags: [
    "Էջի կառուցվածքը|Page structure|Структура страницы",
    "<main>\n  <p>Welcome</p>\n</main>",
    "Welcome",
    "Արի տեսնենք, թե ինչպես է կառուցված վեբ էջը։ Այն կազմված է տարրերից։ Թեգերը ցույց են տալիս, թե որտեղ է սկսվում և ավարտվում ամեն տարր։ Անունը գրում ենք անկյունային փակագծերում։ Փակող թեգում անունից առաջ թեք գիծ ենք դնում։¶Մեր էջի հիմնական մասում մի փոքրիկ պարբերություն կա։ Նախ փակում ենք պարբերությունը, հետո հիմնական մասը։ Տեսնո՞ւմ ես։ Էկրանին մնաց միայն տեքստը։",
    "A web page consists of elements. Tags mark the beginning and end of an element. Write its name inside angle brackets. The closing tag uses the same name with a slash before it.¶Here a paragraph sits inside the main area. Close the paragraph first, then the main area. Only the content is displayed.",
    "Страница состоит из элементов. Теги обозначают начало и конец элемента. Имя пишется в угловых скобках. В закрывающем теге перед тем же именем ставится косая черта.¶Внутри основной части расположен абзац. Сначала закрываем абзац, затем основную часть. Видно только содержимое.",
  ],
  style: [
    "Տեքստի գույնը|Styling text|Цвет текста",
    "<style>p { color: blue; }</style>\n<p>Sky</p>",
    "Sky",
    "Արի մեր էջին մի քիչ գույն տանք։ Էջի կառուցվածքը որոշում է, թե ինչ ենք տեսնելու։ Իսկ թե ինչ տեսք կունենա գրվածքը, որոշում ենք ոճի կանոնով։ Նախ գրում ենք թեգի անունը՝ առանց անկյունային փակագծերի։¶Հետո ձևավոր փակագծերում գրում ենք հատկությունը, երկու կետ, արժեքը և կետ ստորակետ։ Մեր օրինակում ընտրել ենք կապույտ գույնը։ Ահա թե ինչու է այդ փոքրիկ բառը կապույտ։",
    "Markup determines the content of a page. A style rule sets its appearance. Start with the tag name without angle brackets to select the element.¶Inside braces write the property, a colon, the value and a semicolon. Here the color property is set to blue, so the paragraph appears in blue.",
    "Разметка определяет содержимое страницы. Правило стиля задаёт внешний вид. Чтобы выбрать элемент, напиши имя тега без угловых скобок.¶В фигурных скобках пишем свойство, двоеточие, значение и точку с запятой. Свойству цвета задано значение синий. Текст абзаца станет синим.",
  ],
};
const lessonPaths = {
  Python:
    "print quotes variable sequence quotes math sequence variable join condition condition condition loop loop loop loop counter list list list func func func compose",
  SQL: "select select select where where where",
  "HTML & CSS": "tags tags tags style tags style",
};
for (const [course, units] of Object.entries(courses)) {
  const steps = units.flatMap((u) => u.levels.flatMap((l) => l.steps || []));
  let keys = lessonPaths[course]?.split(" ");
  if (!keys) {
    const id = "intro" + Object.keys(courses).indexOf(course);
    const spoken = [
      "Թայփ Սքրիփթ",
      "Ռասթ",
      "Սի",
      "Սի պլյուս պլյուս",
      "Սի շարպ",
      "Սվիֆթ",
      "Կոտլին",
      "Ջավա",
      "Դարթ",
    ][Object.keys(courses).indexOf(course) - 3];
    lessons[id] = [
      output,
      steps[0].answer.replace("Hi", "Welcome"),
      "Welcome",
      spoken +
        " լեզվով գրենք մեր առաջին ողջույնը։ Ծրագրի արդյունքը կարող ենք տեսնել մի պատուհանում, որը կոչվում է կոնսոլ։ Արի գտնենք չակերտների մեջ գրված բառը։ Հենց դրա առաջ էլ արտածման հրահանգն է։¶Հիմա պատկերացրու, որ այդ բառի տեղում քո անունն է։ Նույն հրահանգն արդեն քո անունը ցույց կտա։ Միայն ուշադիր նայիր, թե որտեղ են մեծատառերը, փոքրատառերն ու կետադրական նշանները։ Դրանք թող այնպես, ինչպես օրինակում են։",
      "In " +
        course +
        " we can display results in a text window called the console. Find the quoted word in this example. The output instruction comes just before it.¶Keep the uppercase letters, lowercase letters and punctuation exactly as shown. If you change the word in quotes, the same instruction displays the new text.",
      "В языке " +
        course +
        " результат можно показать в текстовом окне, которое называют консолью. Найди в примере слово в кавычках. Перед ним стоит команда вывода.¶Сохрани заглавные и строчные буквы и знаки препинания. Если заменить слово в кавычках, та же команда выведет новый текст.",
    ];
    keys = [id, "quotes"];
  }
  if (steps.length !== keys.length) throw Error(course);
  steps.forEach((s, i) => (s.explanation = keys[i]));
}
if (typeof module !== "undefined") module.exports = lessons;
