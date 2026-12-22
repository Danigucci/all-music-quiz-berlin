// Question bank for the live quiz (live-host.html + live.html).
// The right answer is always "a", wrong ones in "w"; options are shuffled per game.
// Media lives in /live/audio (and /live/photos for a photo round) and only plays on the host screen.
// `start` is the second of the clip to start from, `gain` evens out loudness between clips (1 = as is).
// Prizes for the top 3, shown to players before the game and on the final podium.
// `logo` is a path on the site (square picture, shown in a circle).
export const PRIZES = [
  { text: 'Билет на Jazz от @artcitypeople_berlin', logo: 'live/prizes/artcitypeople.png' },
  { text: 'Gutschein 20 EUR в @kvartira62', logo: 'live/prizes/kvartira62.png' },
  { text: 'Порция пельменей от @pelmennaia__berlin', logo: 'live/prizes/pelmennaia.png' },
];
// Extra prize for one more place (e.g. 8th), announced after the podium; editable on the host screen.
// `place: 0` switches it off.
export const SPECIAL_PRIZE = { place: 8, text: 'Две ночи в Праге от Villa Wagner' };
// Logos the host can pick in the prize editor on live-host.html (files in /live/prizes)
export const PRIZE_LOGOS = [
  { label: '@artcitypeople_berlin', logo: 'live/prizes/artcitypeople.png' },
  { label: '@kvartira62', logo: 'live/prizes/kvartira62.png' },
  { label: '@shadow.berlin', logo: 'live/prizes/shadow-berlin.png' },
  { label: '@khinkali_station', logo: 'live/prizes/khinkali-station.png' },
  { label: '@pelmennaia__berlin', logo: 'live/prizes/pelmennaia.png' },
];

export const ROUNDS = [
  {
    id: 'hits', kind: 'audio', title: 'Угадай хит',
    rule: 'Звучит фрагмент песни — выбери исполнителя и название.',
    prompt: 'Что это за песня?',
    questions: [
      { media: 'live/audio/r1-01.mp4', gain: 1.68, a: 'Queen — Bohemian Rhapsody', w: ['Queen — Somebody to Love', 'Led Zeppelin — Stairway to Heaven', 'The Beatles — Hey Jude'], info: 'Альбом «A Night at the Opera», 1975' },
      { media: 'live/audio/r1-02.mp4', gain: 0.97, a: 'Madonna — Like a Prayer', w: ['Madonna — La Isla Bonita', 'Cyndi Lauper — Time After Time', 'Whitney Houston — I Wanna Dance with Somebody'], info: 'Альбом «Like a Prayer», 1989' },
      { media: 'live/audio/r1-03.mp4', gain: 0.97, a: 'Eminem — Lose Yourself', w: ['Eminem — Without Me', '50 Cent — In da Club', 'Jay-Z — 99 Problems'], info: 'Саундтрек к фильму «8 миля», 2002' },
      { media: 'live/audio/r1-04.mp4', gain: 0.72, a: 'Britney Spears — Toxic', w: ['Britney Spears — Oops!… I Did It Again', 'Christina Aguilera — Dirrty', 'Kylie Minogue — Can\'t Get You Out of My Head'], info: 'Альбом «In the Zone», 2003' },
      { media: 'live/audio/r1-05.mp4', gain: 0.97, a: 'Coldplay — Viva la Vida', w: ['Coldplay — Clocks', 'The Killers — Mr. Brightside', 'OneRepublic — Counting Stars'], info: 'Альбом «Viva la Vida or Death and All His Friends», 2008' },
      { media: 'live/audio/r1-06.mp4', start: 16, gain: 0.43, a: 'Billie Eilish — bad guy', w: ['Billie Eilish — bury a friend', 'Lorde — Royals', 'Dua Lipa — New Rules'], info: 'Альбом «When We All Fall Asleep, Where Do We Go?», 2019' },
      { media: 'live/audio/r1-07.mp4', gain: 0.79, a: 'Руки Вверх! — Он тебя целует', w: ['Руки Вверх! — Крошка моя', 'Иванушки International — Кукла', 'Отпетые мошенники — Девушки бывают разные'], info: 'Альбом «Конец попсе, танцуют все», 2002' },
      { media: 'live/audio/r1-08.mp4', gain: 0.84, a: 'Ленинград — Мне бы в небо', w: ['Ленинград — WWW', 'Сектор Газа — 30 лет', 'Король и Шут — Кукла колдуна'], info: 'Альбом «Пираты XXI века», 2002' },
      { media: 'live/audio/r1-09.mp4', gain: 0.69, a: 'Сплин — Выхода нет', w: ['Сплин — Орбит без сахара', 'Би-2 — Серебро', 'Мумий Тролль — Утекай'], info: 'Альбом «Гранатовый альбом», 1998' },
      { media: 'live/audio/r1-10.mp4', start: 18, gain: 0.95, a: 'Иванушки International — Тополиный пух', w: ['Иванушки International — Тучи', 'Руки Вверх! — Студент', 'Hi-Fi — Не дано'], info: 'Альбом «Об этом я буду кричать всю ночь», 1998' },
    ],
  },
  {
    id: 'euro', kind: 'audio', title: 'Евровидение',
    rule: 'Звучит песня с Евровидения — угадай, какую страну она представляла.',
    prompt: 'Какую страну представляла эта песня?',
    questions: [
      { media: 'live/audio/r2-01.mp4', gain: 0.73, a: 'Швеция', w: ['Норвегия', 'Дания', 'Великобритания'], info: 'ABBA — Waterloo. Победа в 1974 году' },
      { media: 'live/audio/r2-02.mp4', gain: 0.79, a: 'Финляндия', w: ['Швеция', 'Норвегия', 'Германия'], info: 'Lordi — Hard Rock Hallelujah. Победа в 2006 году' },
      { media: 'live/audio/r2-03.mp4', gain: 0.63, a: 'Россия', w: ['Украина', 'Беларусь', 'Азербайджан'], info: 'Дима Билан — Believe. Победа в 2008 году' },
      { media: 'live/audio/r2-04.mp4', gain: 0.78, a: 'Норвегия', w: ['Беларусь', 'Швеция', 'Россия'], info: 'Alexander Rybak — Fairytale. Победа в 2009 году' },
      { media: 'live/audio/r2-05.mp4', gain: 0.56, a: 'Германия', w: ['Австрия', 'Швейцария', 'Дания'], info: 'Lena — Satellite. Победа в 2010 году' },
      { media: 'live/audio/r2-06.mp4', gain: 0.86, a: 'Австрия', w: ['Германия', 'Нидерланды', 'Швеция'], info: 'Conchita Wurst — Rise Like a Phoenix. Победа в 2014 году' },
      { media: 'live/audio/r2-07.mp4', gain: 0.68, a: 'Израиль', w: ['Кипр', 'Греция', 'Мальта'], info: 'Netta — Toy. Победа в 2018 году' },
      { media: 'live/audio/r2-08.mp4', gain: 1.06, a: 'Нидерланды', w: ['Бельгия', 'Великобритания', 'Ирландия'], info: 'Duncan Laurence — Arcade. Победа в 2019 году' },
      { media: 'live/audio/r2-09.mp4', gain: 0.45, a: 'Италия', w: ['Испания', 'Франция', 'Сан-Марино'], info: 'Måneskin — Zitti e buoni. Победа в 2021 году' },
      { media: 'live/audio/r2-10.mp4', gain: 0.49, a: 'Украина', w: ['Россия', 'Молдова', 'Польша'], info: 'Верка Сердючка — Dancing Lasha Tumbai. Второе место в 2007 году' },
    ],
  },
  {
    id: 'film', kind: 'audio', title: 'Музыка в кино',
    rule: 'Звучит саундтрек — угадай фильм или сериал.',
    prompt: 'Из какого фильма или сериала?',
    questions: [
      { media: 'live/audio/r3-01.mp4', gain: 1.13, a: 'Миссия невыполнима', w: ['Идентификация Борна', 'Одиннадцать друзей Оушена', 'Шпионские игры'], info: 'Lalo Schifrin — Mission: Impossible' },
      { media: 'live/audio/r3-02.mp4', gain: 0.83, a: 'Джеймс Бонд', w: ['Остин Пауэрс', 'Шерлок Холмс', 'Kingsman'], info: 'John Barry — James Bond Theme («Доктор Ноу», 1962)' },
      { media: 'live/audio/r3-03.mp4', gain: 1.82, a: 'Индиана Джонс', w: ['Звёздные войны', 'Супермен', 'Назад в будущее'], info: 'John Williams — Raiders March' },
      { media: 'live/audio/r3-04.mp4', start: 4, gain: 6, a: 'Парк Юрского периода', w: ['Инопланетянин', 'Кинг-Конг', 'Аватар'], info: 'John Williams — Theme from Jurassic Park' },
      { media: 'live/audio/r3-05.mp4', gain: 0.97, a: 'Розовая пантера', w: ['Семейка Аддамс', 'Завтрак у Тиффани', 'Операция «Ы»'], info: 'Henry Mancini — The Pink Panther Theme' },
      { media: 'live/audio/r3-06.mp4', gain: 0.89, a: 'Крёстный отец', w: ['Однажды в Америке', 'Лицо со шрамом', 'Славные парни'], info: 'Nino Rota — Love Theme from The Godfather' },
      { media: 'live/audio/r3-07.mp4', gain: 0.62, a: 'Шрек', w: ['Ледниковый период', 'Мадагаскар', 'История игрушек'], info: 'Smash Mouth — All Star' },
      { media: 'live/audio/r3-08.mp4', gain: 3.11, a: 'Король Лев', w: ['Тарзан', 'Книга джунглей', 'Покахонтас'], info: 'Carmen Twillie, Lebo M — Circle of Life' },
      { media: 'live/audio/r3-09.mp4', gain: 1.17, a: 'Ирония судьбы, или С лёгким паром!', w: ['Служебный роман', 'Москва слезам не верит', 'Карнавальная ночь'], info: 'Сергей Никитин — «Если у вас нету тёти» (музыка М. Таривердиева)' },
      { media: 'live/audio/r3-10.mp4', gain: 0.97, a: 'Бригада', w: ['Бумер', 'Брат 2', 'Бандитский Петербург'], info: 'Алексей Шелыгин — «Бригада (Пролог)»' },
    ],
  },
];

// "Romantic Collection" — a second, love-themed game. Clips are live/audio/m*.mp4.
export const ROMANTIC_ROUNDS = [
  {
    id: 'love', kind: 'audio', title: 'Песни о любви',
    rule: 'Звучит фрагмент песни о любви — выбери исполнителя и название.',
    prompt: 'Что это за песня?',
    questions: [
      { media: 'live/audio/m1-01.mp4', gain: 1.06, a: 'Elvis Presley — Can\'t Help Falling in Love', w: ['Elvis Presley — Love Me Tender', 'Frank Sinatra — Strangers in the Night', 'The Platters — Only You'], info: 'Из фильма «Голубые Гавайи», 1961' },
      { media: 'live/audio/m1-02.mp4', gain: 0.89, a: 'Lionel Richie — Hello', w: ['Lionel Richie — Say You, Say Me', 'Stevie Wonder — I Just Called to Say I Love You', 'Phil Collins — Against All Odds'], info: 'Альбом «Can\'t Slow Down», 1983' },
      { media: 'live/audio/m1-03.mp4', gain: 0.82, a: 'Bryan Adams — Heaven', w: ['Bryan Adams — (Everything I Do) I Do It for You', 'Richard Marx — Right Here Waiting', 'Foreigner — I Want to Know What Love Is'], info: 'Альбом «Reckless», 1984' },
      { media: 'live/audio/m1-04.mp4', gain: 0.9, a: 'Adele — Someone Like You', w: ['Adele — Hello', 'Amy Winehouse — Back to Black', 'Sam Smith — Stay with Me'], info: 'Альбом «21», 2011' },
      { media: 'live/audio/m1-05.mp4', gain: 0.61, a: 'Bruno Mars — Just the Way You Are', w: ['Bruno Mars — When I Was Your Man', 'Jason Mraz — I\'m Yours', 'Maroon 5 — Sugar'], info: 'Альбом «Doo-Wops & Hooligans», 2010' },
      { media: 'live/audio/m1-06.mp4', gain: 0.71, a: 'John Legend — All of Me', w: ['John Legend — Ordinary People', 'James Arthur — Say You Won\'t Let Go', 'Sam Smith — I\'m Not the Only One'], info: 'Альбом «Love in the Future», 2013' },
      { media: 'live/audio/m1-07.mp4', gain: 0.84, a: 'Ed Sheeran — Perfect', w: ['Ed Sheeran — Thinking Out Loud', 'Lewis Capaldi — Someone You Loved', 'Shawn Mendes — Treat You Better'], info: 'Альбом «÷», 2017' },
      { media: 'live/audio/m1-08.mp4', gain: 1.5, a: 'Алла Пугачёва — Миллион алых роз', w: ['Алла Пугачёва — Позови меня с собой', 'София Ротару — Лаванда', 'Валерий Леонтьев — Дельтаплан'], info: 'Музыка Раймонда Паулса, слова Андрея Вознесенского' },
      { media: 'live/audio/m1-09.mp4', gain: 0.48, a: 'Звери — Всё, что тебя касается', w: ['Звери — Районы-кварталы', 'Мумий Тролль — Владивосток 2000', 'Сплин — Романс'], info: 'Роман Билык и группа «Звери»' },
      { media: 'live/audio/m1-10.mp4', gain: 0.55, a: 'Валерий Меладзе — Красиво', w: ['Валерий Меладзе — Сэра', 'Григорий Лепс — Натали', 'Леонид Агутин — Хоп хей лала лей'], info: 'Музыка и слова Константина Меладзе' },
    ],
  },
  {
    id: 'duets', kind: 'audio', title: 'Дуэты',
    rule: 'Звучит песня о любви на два голоса — угадай, кто её поёт.',
    prompt: 'Кто поёт этот дуэт?',
    questions: [
      { media: 'live/audio/m2-01.mp4', start: 3, gain: 1.28, a: 'Lady Gaga & Bradley Cooper', w: ['Lady Gaga & Tony Bennett', 'Pink & Nate Ruess', 'Miley Cyrus & Billy Ray Cyrus'], info: 'Shallow — из фильма «Звезда родилась», 2018' },
      { media: 'live/audio/m2-02.mp4', gain: 0.93, a: 'Elton John & Kiki Dee', w: ['Elton John & George Michael', 'Rod Stewart & Tina Turner', 'Paul McCartney & Stevie Wonder'], info: 'Don\'t Go Breaking My Heart, 1976' },
      { media: 'live/audio/m2-03.mp4', gain: 0.74, a: 'Marvin Gaye & Tammi Terrell', w: ['Diana Ross & Lionel Richie', 'Ike & Tina Turner', 'Sonny & Cher'], info: 'Ain\'t No Mountain High Enough, 1967' },
      { media: 'live/audio/m2-04.mp4', gain: 1.06, a: 'Dolly Parton & Kenny Rogers', w: ['Johnny Cash & June Carter', 'Shania Twain & Bryan White', 'Willie Nelson & Julio Iglesias'], info: 'Islands in the Stream, 1983 — песню написали Bee Gees' },
      { media: 'live/audio/m2-05.mp4', gain: 1.27, a: 'Céline Dion & Peabo Bryson', w: ['Céline Dion & Andrea Bocelli', 'Mariah Carey & Luther Vandross', 'Whitney Houston & Bobby Brown'], info: 'Beauty and the Beast — из мультфильма «Красавица и Чудовище», 1991' },
      { media: 'live/audio/m2-06.mp4', gain: 0.78, a: 'Rihanna & Mikky Ekko', w: ['Rihanna & Eminem', 'Rihanna & Calvin Harris', 'Selena Gomez & Kygo'], info: 'Stay, 2012' },
      { media: 'live/audio/m2-07.mp4', gain: 0.5, a: 'ZAYN & Taylor Swift', w: ['Taylor Swift & Ed Sheeran', 'Shawn Mendes & Camila Cabello', 'Harry Styles & Dua Lipa'], info: 'I Don\'t Wanna Live Forever — из фильма «На пятьдесят оттенков темнее», 2016' },
      { media: 'live/audio/m2-08.mp4', gain: 0.81, a: 'Леонид Агутин & Анжелика Варум', w: ['Филипп Киркоров & Алла Пугачёва', 'Владимир Пресняков & Наталья Подольская', 'Дмитрий Маликов & Наталья Ветлицкая'], info: 'Королева' },
      { media: 'live/audio/m2-09.mp4', gain: 0.63, a: 'Валерия & Стас Пьеха', w: ['Ани Лорак & Григорий Лепс', 'Жасмин & Стас Михайлов', 'Валерия & Иосиф Пригожин'], info: 'Ты грустишь' },
      { media: 'live/audio/m2-10.mp4', gain: 0.65, a: 'Artik & Asti', w: ['Мот & Бьянка', 'Баста & Полина Гагарина', 'Егор Крид & Нюша'], info: 'Неделимы, 2017' },
    ],
  },
  {
    id: 'romfilm', kind: 'audio', title: 'Романтическое кино',
    rule: 'Звучит песня или музыка из фильма о любви — угадай фильм.',
    prompt: 'Из какого фильма?',
    questions: [
      { media: 'live/audio/m3-01.mp4', gain: 1.04, a: 'Титаник', w: ['Пёрл-Харбор', 'Унесённые ветром', 'Великий Гэтсби'], info: 'Céline Dion — My Heart Will Go On, 1997' },
      { media: 'live/audio/m3-02.mp4', gain: 1.34, a: 'Грязные танцы', w: ['Бриолин', 'Флэшдэнс', 'Шаг вперёд'], info: 'Bill Medley & Jennifer Warnes — (I\'ve Had) The Time of My Life, 1987' },
      { media: 'live/audio/m3-03.mp4', gain: 0.89, a: 'Красотка', w: ['Сбежавшая невеста', 'Свадьба лучшего друга', 'Как отделаться от парня за 10 дней'], info: 'Roy Orbison — Oh, Pretty Woman' },
      { media: 'live/audio/m3-04.mp4', gain: 1.15, a: 'Ноттинг Хилл', w: ['Реальная любовь', 'Четыре свадьбы и одни похороны', 'Дневник Бриджит Джонс'], info: 'Elvis Costello — She, 1999' },
      { media: 'live/audio/m3-05.mp4', gain: 1.81, a: 'Привидение', w: ['Дневник памяти', 'Город ангелов', 'Офицер и джентльмен'], info: 'The Righteous Brothers — Unchained Melody' },
      { media: 'live/audio/m3-06.mp4', gain: 2.34, a: 'Телохранитель', w: ['Неспящие в Сиэтле', 'Ромео + Джульетта', 'Предложение'], info: 'Whitney Houston — I Will Always Love You, 1992' },
      { media: 'live/audio/m3-07.mp4', gain: 1.31, a: 'Ла-Ла Ленд', w: ['Звезда родилась', 'Величайший шоумен', 'Мулен Руж'], info: 'Ryan Gosling — City of Stars, 2016' },
      { media: 'live/audio/m3-08.mp4', gain: 0.76, a: 'Сумерки', w: ['Дневник памяти', 'Виноваты звёзды', 'После'], info: 'Christina Perri — A Thousand Years («Сумерки. Сага. Рассвет», 2011)' },
      { media: 'live/audio/m3-09.mp4', gain: 1.2, a: 'Амели', w: ['Вечное сияние чистого разума', '500 дней лета', 'Полночь в Париже'], info: 'Yann Tiersen — Comptine d\'un autre été, 2001' },
      { media: 'live/audio/m3-10.mp4', gain: 1.33, a: 'Москва слезам не верит', w: ['Служебный роман', 'Ирония судьбы, или С лёгким паром!', 'Покровские ворота'], info: 'Татьяна и Сергей Никитины — «Александра», 1979' },
    ],
  },
];

// "Музыка в кино" — a film-music game. Clips are live/audio/c*.mp4.
export const CINEMA_ROUNDS = [
  {
    id: 'cinehits', kind: 'audio', title: 'Хиты из фильмов',
    rule: 'Звучит песня из фильма — угадай фильм.',
    prompt: 'Из какого фильма эта песня?',
    questions: [
      { media: 'live/audio/c1-01.mp4', gain: 1.68, a: 'Охотники за привидениями', w: ['Гремлины', 'Битлджус', 'Назад в будущее'], info: 'Ray Parker Jr. — Ghostbusters, 1984' },
      { media: 'live/audio/c1-02.mp4', gain: 2.37, a: 'Рокки 3', w: ['Рэмбо: Первая кровь', 'Парень-каратист', 'Лучший стрелок'], info: 'Survivor — Eye of the Tiger, 1982' },
      { media: 'live/audio/c1-03.mp4', gain: 1.17, a: 'Лучший стрелок', w: ['Грязные танцы', 'Флэшдэнс', 'Офицер и джентльмен'], info: 'Berlin — Take My Breath Away, 1986' },
      { media: 'live/audio/c1-04.mp4', gain: 1.97, a: 'Назад в будущее', w: ['Охотники за привидениями', 'Феррис Бьюллер берёт выходной', 'Гремлины'], info: 'Huey Lewis & The News — The Power of Love, 1985' },
      { media: 'live/audio/c1-05.mp4', gain: 1.43, a: 'Свободные (Footloose)', w: ['Флэшдэнс', 'Грязные танцы', 'Бриолин'], info: 'Kenny Loggins — Footloose, 1984' },
      { media: 'live/audio/c1-06.mp4', gain: 0.74, a: 'Криминальное чтиво', w: ['Убить Билла', 'Бешеные псы', 'Однажды в… Голливуде'], info: 'Dick Dale — Misirlou' },
      { media: 'live/audio/c1-07.mp4', gain: 0.76, a: 'Холодное сердце', w: ['Рапунцель: Запутанная история', 'Моана', 'Энканто'], info: 'Idina Menzel — Let It Go, 2013' },
      { media: 'live/audio/c1-08.mp4', gain: 3.63, a: '007: Координаты «Скайфолл»', w: ['Казино «Рояль»', 'Квант милосердия', '007: Спектр'], info: 'Adele — Skyfall, 2012 — «Оскар» за лучшую песню' },
      { media: 'live/audio/c1-09.mp4', gain: 0.97, a: 'Стражи Галактики', w: ['Мстители', 'Дэдпул', 'Тор: Рагнарёк'], info: 'Blue Swede — Hooked on a Feeling' },
      { media: 'live/audio/c1-10.mp4', gain: 0.69, a: 'Барби', w: ['Дрянные девчонки', 'Блондинка в законе', 'Бедные-несчастные'], info: 'Dua Lipa — Dance the Night, 2023' },
    ],
  },
  {
    id: 'themes', kind: 'audio', title: 'Великие темы',
    rule: 'Звучит инструментальная тема — угадай фильм или сериал.',
    prompt: 'Из какого фильма или сериала?',
    questions: [
      { media: 'live/audio/c2-01.mp4', gain: 1.23, a: 'Звёздные войны', w: ['Звёздный путь', 'Супермен', 'Дюна'], info: 'John Williams — Main Title, 1977' },
      { media: 'live/audio/c2-02.mp4', gain: 5.5, a: 'Гарри Поттер', w: ['Хроники Нарнии', 'Властелин колец', 'Золотой компас'], info: 'John Williams — Hedwig\'s Theme, 2001' },
      { media: 'live/audio/c2-03.mp4', start: 3, gain: 0.88, a: 'Пираты Карибского моря', w: ['Гладиатор', 'Остров головорезов', 'Хозяин морей'], info: 'Klaus Badelt — He\'s a Pirate, 2003' },
      { media: 'live/audio/c2-04.mp4', gain: 1.78, a: 'Гладиатор', w: ['Троя', 'Царство небесное', 'Храброе сердце'], info: 'Lisa Gerrard & Hans Zimmer — Now We Are Free, 2000' },
      { media: 'live/audio/c2-05.mp4', gain: 1.93, a: 'Интерстеллар', w: ['Начало', 'Гравитация', 'Марсианин'], info: 'Hans Zimmer — Cornfield Chase, 2014' },
      { media: 'live/audio/c2-06.mp4', gain: 5.62, a: 'Форрест Гамп', w: ['Зелёная миля', 'Побег из Шоушенка', 'Изгой'], info: 'Alan Silvestri — Feather Theme, 1994' },
      { media: 'live/audio/c2-07.mp4', gain: 1.41, a: 'Терминатор', w: ['Робокоп', 'Хищник', 'Чужие'], info: 'Brad Fiedel — The Terminator Theme, 1984' },
      { media: 'live/audio/c2-08.mp4', gain: 1.2, a: 'Хороший, плохой, злой', w: ['Великолепная семёрка', 'Джанго освобождённый', 'За пригоршню долларов'], info: 'Ennio Morricone — Main Title, 1966' },
      { media: 'live/audio/c2-09.mp4', gain: 3.8, a: 'Один дома', w: ['Гринч — похититель Рождества', 'Эльф', 'Полярный экспресс'], info: 'John Williams — Somewhere in My Memory, 1990' },
      { media: 'live/audio/c2-10.mp4', gain: 1.08, a: 'Игра престолов', w: ['Викинги', 'Ведьмак', 'Властелин колец: Кольца власти'], info: 'Ramin Djawadi — Main Title, 2011' },
    ],
  },
  {
    id: 'ourfilm', kind: 'audio', title: 'Наше кино',
    rule: 'Звучит песня из советского или российского фильма — угадай фильм.',
    prompt: 'Из какого фильма эта песня?',
    questions: [
      { media: 'live/audio/c3-01.mp4', gain: 1.97, a: 'Бриллиантовая рука', w: ['Кавказская пленница', 'Операция «Ы»', 'Джентльмены удачи'], info: 'Юрий Никулин — «Песня про зайцев», 1968' },
      { media: 'live/audio/c3-02.mp4', gain: 1.22, a: 'Кавказская пленница', w: ['Бриллиантовая рука', 'Иван Васильевич меняет профессию', 'Джентльмены удачи'], info: 'Аида Ведищева — «Песенка о медведях», 1967' },
      { media: 'live/audio/c3-03.mp4', gain: 1.17, a: 'Иван Васильевич меняет профессию', w: ['Бриллиантовая рука', 'Не может быть!', 'Двенадцать стульев'], info: 'Валерий Золотухин — «Разговор со счастьем», 1973' },
      { media: 'live/audio/c3-04.mp4', gain: 1.51, a: 'Гардемарины, вперёд!', w: ['Д\'Артаньян и три мушкетёра', 'Гусарская баллада', 'Тот самый Мюнхгаузен'], info: 'Дмитрий Харатьян, Олег Анофриев — «Не вешать нос», 1987' },
      { media: 'live/audio/c3-05.mp4', gain: 1.48, a: 'Д\'Артаньян и три мушкетёра', w: ['Гардемарины, вперёд!', 'Собака на сене', 'Тот самый Мюнхгаузен'], info: '«Песня мушкетёров» (Пора-пора-порадуемся), 1979' },
      { media: 'live/audio/c3-06.mp4', gain: 1.6, a: 'Приключения Электроника', w: ['Гостья из будущего', 'Чучело', 'Усатый нянь'], info: '«Крылатые качели», 1979' },
      { media: 'live/audio/c3-07.mp4', gain: 3.67, a: 'Служебный роман', w: ['Гараж', 'Москва слезам не верит', 'Ирония судьбы, или С лёгким паром!'], info: 'Алиса Фрейндлих — «Моей душе покоя нет», 1977' },
      { media: 'live/audio/c3-08.mp4', gain: 0.44, a: 'Мимино', w: ['Кин-дза-дза!', 'Не горюй!', 'Джентльмены удачи'], info: 'Вахтанг Кикабидзе — «Чито-грито», 1977' },
      { media: 'live/audio/c3-09.mp4', gain: 1.08, a: 'Белое солнце пустыни', w: ['Неуловимые мстители', 'Свой среди чужих, чужой среди своих', 'Офицеры'], info: 'Павел Луспекаев — «Ваше благородие, госпожа Удача», 1970' },
      { media: 'live/audio/c3-10.mp4', gain: 2.45, a: 'Брат', w: ['Бумер', 'Жмурки', 'Война'], info: 'Наутилус Помпилиус — «Крылья», 1997' },
    ],
  },
];

export const ALPHABET_ROUNDS = [
  {
    id: 'alphaR', kind: 'audio', title: 'Буквы R и Р',
    rule: 'Исполнитель начинается на R или Р — угадай песню.',
    prompt: 'Что это за песня?',
    questions: [
      { media: 'live/audio/a1-01.mp4', gain: 0.93, a: 'Rihanna — Umbrella', w: ['Rihanna — Diamonds', 'Rita Ora — Anywhere', 'Robbie Williams — Feel'], info: 'Альбом «Good Girl Gone Bad», 2007' },
      { media: 'live/audio/a1-02.mp4', gain: 0.8, a: 'Руки Вверх! — Крошка моя', w: ['Руки Вверх! — 18 мне уже', 'Руки Вверх! — Студент', 'Ромарио — Улетай на юг'] },
      { media: 'live/audio/a1-03.mp4', gain: 0.69, a: 'Red Hot Chili Peppers — Californication', w: ['Red Hot Chili Peppers — Scar Tissue', 'Radiohead — Creep', 'Rage Against the Machine — Killing in the Name'], info: 'Альбом «Californication», 1999' },
      { media: 'live/audio/a1-04.mp4', gain: 1.07, a: 'Рефлекс — Сойти с ума', w: ['Рефлекс — Non-Stop', 'Ранетки — Ангелы', 'Руки Вверх! — Малыш'] },
      { media: 'live/audio/a1-05.mp4', gain: 0.85, a: 'Roxette — It Must Have Been Love', w: ['Roxette — Listen to Your Heart', 'Richard Marx — Right Here Waiting', 'Rod Stewart — Sailing'] },
      { media: 'live/audio/a1-06.mp4', gain: 1.19, a: 'Ранетки — О тебе', w: ['Ранетки — Ангелы', 'Ранетки — Она одна', 'Ромарио — Мой главный порок'], info: 'Альбом «Ранетки», 2006' },
      { media: 'live/audio/a1-07.mp4', gain: 0.82, a: 'Rammstein — Du hast', w: ['Rammstein — Sonne', 'Rammstein — Engel', 'Rammstein — Ich will'], info: 'Альбом «Sehnsucht», 1997' },
      { media: 'live/audio/a1-08.mp4', gain: 1.16, a: 'Рок-Острова — Ничего не говори', w: ['Ромарио — Я вернусь', 'Рождество — Бог даст, будет', 'Руки Вверх! — Песенка'], info: 'Альбом «Взлети же к небу», 1997' },
      { media: 'live/audio/a1-09.mp4', gain: 1.05, a: 'R.E.M. — Losing My Religion', w: ['R.E.M. — Everybody Hurts', 'Radiohead — Karma Police', 'R.E.M. — Shiny Happy People'], info: 'Альбом «Out of Time», 1991' },
      { media: 'live/audio/a1-10.mp4', gain: 0.73, a: 'Rauf & Faik — Детство', w: ['Rauf & Faik — Колыбельная', 'Ramil\' — Сияй', 'Rasa — Пчеловод'] },
    ],
  },
  {
    id: 'alphaL', kind: 'audio', title: 'Буквы L и Л',
    rule: 'Исполнитель начинается на L или Л — угадай песню.',
    prompt: 'Что это за песня?',
    questions: [
      { media: 'live/audio/a2-01.mp4', gain: 0.52, a: 'Linkin Park — Numb', w: ['Linkin Park — In the End', 'Linkin Park — Crawling', 'Limp Bizkit — Behind Blue Eyes'], info: 'Альбом «Meteora», 2003' },
      { media: 'live/audio/a2-02.mp4', gain: 0.62, a: 'Лолита — На Титанике', w: ['Лолита — Шпилька-каблучок', 'Лайма Вайкуле — Ещё не вечер', 'Лариса Долина — Погода в доме'] },
      { media: 'live/audio/a2-03.mp4', gain: 0.68, a: 'Lana Del Rey — Summertime Sadness', w: ['Lana Del Rey — Young and Beautiful', 'Lorde — Royals', 'Lady Gaga — Alejandro'], info: 'Альбом «Born to Die», 2012' },
      { media: 'live/audio/a2-04.mp4', gain: 1.51, a: 'Леонид Агутин — Хоп хэй лала лэй', w: ['Леонид Агутин — Босоногий мальчик', 'Леонид Агутин — Остров', 'Лесоповал — Я куплю тебе дом'] },
      { media: 'live/audio/a2-05.mp4', gain: 0.68, a: 'Lenny Kravitz — Fly Away', w: ['Lenny Kravitz — American Woman', 'Lenny Kravitz — Are You Gonna Go My Way', 'Living Colour — Cult of Personality'], info: 'Альбом «5», 1998' },
      { media: 'live/audio/a2-06.mp4', gain: 1.0, a: 'Леприконсы — Хали-гали, паратрупер', w: ['Лесоповал — Я куплю тебе дом', 'Лолита — Шпилька-каблучок', 'Ляпис Трубецкой — Евпатория'] },
      { media: 'live/audio/a2-07.mp4', gain: 2.0, a: 'Lou Bega — Mambo No. 5', w: ['Lou Bega — I Got a Girl', 'Las Ketchup — Asereje', 'Los del Río — Macarena'] },
      { media: 'live/audio/a2-08.mp4', gain: 1.6, a: 'Лайма Вайкуле — Вернисаж', w: ['Лайма Вайкуле — Ещё не вечер', 'Лариса Долина — Погода в доме', 'Лев Лещенко — Соловьиная роща'] },
      { media: 'live/audio/a2-09.mp4', gain: 0.68, a: 'Lady Gaga — Bad Romance', w: ['Lady Gaga — Poker Face', 'Lady Gaga — Paparazzi', 'Lily Allen — Smile'], info: 'Альбом «The Fame Monster», 2009' },
      { media: 'live/audio/a2-10.mp4', gain: 0.79, a: 'Ляпис Трубецкой — Капитал', w: ['Ляпис Трубецкой — Воины света', 'Ляпис Трубецкой — Яблони', 'Ленинград — WWW'], info: 'Альбом «Капитал», 2007' },
    ],
  },
  {
    id: 'alphaF', kind: 'audio', title: 'Буквы F и Ф',
    rule: 'Исполнитель начинается на F или Ф — угадай песню.',
    prompt: 'Что это за песня?',
    questions: [
      { media: 'live/audio/a3-01.mp4', gain: 1.06, a: 'Franz Ferdinand — Take Me Out', w: ['Franz Ferdinand — Do You Want To', 'Foals — My Number', 'Foster the People — Pumped Up Kicks'], info: 'Альбом «Franz Ferdinand», 2004' },
      { media: 'live/audio/a3-02.mp4', gain: 1.23, a: 'Филипп Киркоров — Зайка моя', w: ['Филипп Киркоров — Мария', 'Филипп Киркоров — Жестокая любовь', 'Филипп Киркоров — Цвет настроения синий'] },
      { media: 'live/audio/a3-03.mp4', gain: 1.84, a: 'Fugees — Killing Me Softly', w: ['Fugees — Ready or Not', 'Fergie — Big Girls Don\'t Cry', 'Fat Joe — Lean Back'], info: 'Альбом «The Score», 1996' },
      { media: 'live/audio/a3-04.mp4', gain: 1.55, a: 'Фактор 2 — Красавица', w: ['Фабрика — Про любовь', 'Филипп Киркоров — Мария', 'Френдзона — Последний экзамен'] },
      { media: 'live/audio/a3-05.mp4', gain: 0.54, a: 'Foo Fighters — Everlong', w: ['Foo Fighters — The Pretender', 'Foo Fighters — Learn to Fly', 'Fall Out Boy — Sugar, We\'re Goin Down'], info: 'Альбом «The Colour and the Shape», 1997' },
      { media: 'live/audio/a3-06.mp4', gain: 0.97, a: 'Фабрика — Не виноватая я', w: ['Фабрика — Про любовь', 'Фабрика — Рыбка', 'Френдзона — Последний экзамен'] },
      { media: 'live/audio/a3-07.mp4', gain: 0.62, a: 'Florence + the Machine — Dog Days Are Over', w: ['Florence + the Machine — Shake It Out', 'Foster the People — Pumped Up Kicks', 'Fleetwood Mac — Dreams'], info: 'Альбом «Lungs», 2009' },
      { media: 'live/audio/a3-08.mp4', gain: 1.04, a: 'Фристайл — Ах, какая женщина', w: ['Филипп Киркоров — Ты, ты, ты', 'Фабрика — Рыбка', 'Френдзона — Мэйби бэйби'] },
      { media: 'live/audio/a3-09.mp4', gain: 1.48, a: 'FEDUK — Хлопья летят наверх', w: ['FEDUK — Моряк', 'FACE — Юморист', 'Френдзона — Мэйби бэйби'] },
      { media: 'live/audio/a3-10.mp4', gain: 1.46, a: 'Fatboy Slim — Right Here, Right Now', w: ['Fatboy Slim — Praise You', 'Faithless — Insomnia', 'Fedde Le Grand — Put Your Hands Up for Detroit'], info: 'Альбом «You\'ve Come a Long Way, Baby», 1998' },
    ],
  },
];

// Hitster-style round: every player builds their own timeline of songs by release year
export const TIMELINE_ROUND = {
  id: 'timeline', kind: 'timeline', title: 'Лента времени', seconds: 20,
  rule: 'Слушай песню и поставь её на свою ленту — раньше, позже или между песнями, которые уже есть. Угадал место — песня остаётся на ленте.',
  prompt: 'Куда на твоей ленте встанет эта песня?',
  anchor: { year: 1991, a: 'Nirvana — Smells Like Teen Spirit' },
  questions: [
      { media: 'live/audio/h01.mp4', gain: 1.04, a: 'ABBA — Dancing Queen', year: 1976 },
      { media: 'live/audio/h02.mp4', gain: 1.26, a: 'Земфира — Хочешь?', year: 2000 },
      { media: 'live/audio/h03.mp4', gain: 2.4, a: 'Survivor — Eye of the Tiger', year: 1982 },
      { media: 'live/audio/h04.mp4', gain: 0.86, a: 't.A.T.u. — Нас не догонят', year: 2001 },
      { media: 'live/audio/h05.mp4', gain: 1.3, a: 'The Beatles — Hey Jude', year: 1968 },
      { media: 'live/audio/h06.mp4', gain: 1.05, a: 'Мумий Тролль — Владивосток 2000', year: 1997 },
      { media: 'live/audio/h07.mp4', gain: 1.06, a: 'Eminem — Lose Yourself', year: 2002 },
      { media: 'live/audio/h08.mp4', gain: 1.84, a: 'Кино — Группа крови', year: 1988 },
      { media: 'live/audio/h09.mp4', gain: 0.84, a: 'Daft Punk — Get Lucky', year: 2013 },
      { media: 'live/audio/h10.mp4', gain: 0.67, a: 'Little Big — Skibidi', year: 2018 },
      { media: 'live/audio/h11.mp4', gain: 2.48, a: 'Queen — Bohemian Rhapsody', year: 1975 },
      { media: 'live/audio/h12.mp4', gain: 0.64, a: 'Ed Sheeran — Shape of You', year: 2017 },
  ],
};

export const WORLD_TIMELINE_ROUND = {
  id: 'world', kind: 'timeline', title: 'Вокруг света', seconds: 20,
  rule: 'Песни о городах и странах со всего света. Слушай и ставь песню на свою ленту — раньше, позже или между песнями, которые уже есть. Угадал место — песня остаётся на ленте.',
  prompt: 'Куда на твоей ленте встанет эта песня?',
  anchor: { year: 1985, a: 'USA for Africa — We Are the World' },
  questions: [
      { media: 'live/audio/w01.mp4', gain: 2.51, a: 'Кар-Мэн — Лондон, гуд бай!', year: 1991 },
      { media: 'live/audio/w02.mp4', gain: 0.78, a: 'Shakira — Waka Waka (This Time for Africa)', year: 2010 },
      { media: 'live/audio/w03.mp4', gain: 0.92, a: 'Pet Shop Boys — Go West', year: 1993 },
      { media: 'live/audio/w04.mp4', gain: 1.51, a: 'Би-2 feat. Oxxxymiron — Пора возвращаться домой', year: 2017 },
      { media: 'live/audio/w06.mp4', gain: 1.64, a: 'Dschinghis Khan — Moskau', year: 1979 },
      { media: 'live/audio/w07.mp4', gain: 0.62, a: 'PSY — Gangnam Style', year: 2012 },
      { media: 'live/audio/w08.mp4', gain: 1.17, a: 'Самоцветы — Мой адрес — Советский Союз', year: 1973 },
      { media: 'live/audio/w11.mp4', gain: 0.83, a: 'Madonna — La Isla Bonita', year: 1986 },
      { media: 'live/audio/w12.mp4', gain: 0.92, a: 'Boney M. — Rivers of Babylon', year: 1978 },
      { media: 'live/audio/w13.mp4', gain: 0.66, a: 'Little Big — Uno', year: 2020 },
      { media: 'live/audio/w16.mp4', gain: 1.01, a: 'Joe Dassin — Les Champs-Élysées', year: 1969 },
      { media: 'live/audio/w17.mp4', gain: 0.91, a: 'The Beatles — Back in the U.S.S.R.', year: 1968 },
      { media: 'live/audio/w19.mp4', gain: 1.43, a: 'Eagles — Hotel California', year: 1976 },
      { media: 'live/audio/w21.mp4', gain: 1.57, a: 'Glenn Miller — Chattanooga Choo Choo', year: 1941 },
      { media: 'live/audio/w22.mp4', gain: 1.29, a: 'Ray Charles — Georgia on My Mind', year: 1960 },
      { media: 'live/audio/w23.mp4', gain: 1.41, a: 'Elvis Presley — Viva Las Vegas', year: 1964 },
      { media: 'live/audio/w24.mp4', gain: 2.04, a: 'Gerry Rafferty — Baker Street', year: 1978 },
      { media: 'live/audio/w25.mp4', gain: 0.93, a: 'The Clash — London Calling', year: 1979 },
      { media: 'live/audio/w27.mp4', gain: 3.51, a: 'Frank Sinatra — New York, New York', year: 1980 },
      { media: 'live/audio/w28.mp4', gain: 1.15, a: 'Duran Duran — Rio', year: 1982 },
      { media: 'live/audio/w29.mp4', gain: 0.91, a: 'Bruce Springsteen — Born in the U.S.A.', year: 1984 },
      { media: 'live/audio/w31.mp4', gain: 0.74, a: '2Pac feat. Dr. Dre — California Love', year: 1995 },
      { media: 'live/audio/w33.mp4', gain: 0.73, a: 'Vengaboys — We\'re Going to Ibiza!', year: 1999 },
      { media: 'live/audio/w34.mp4', gain: 2.92, a: 'ДДТ — Родина', year: 1992 },
      { media: 'live/audio/w35.mp4', gain: 0.79, a: 'Ёлка — Прованс', year: 2010 },
      { media: 'live/audio/w36.mp4', gain: 0.73, a: 'Ed Sheeran — Galway Girl', year: 2017 },
      { media: 'live/audio/w37.mp4', gain: 2.19, a: 'Scorpions — Wind of Change', year: 1990 },
      { media: 'live/audio/w38.mp4', gain: 1.29, a: 'Falco — Vienna Calling', year: 1985 },
      { media: 'live/audio/w39.mp4', gain: 0.87, a: 'Desireless — Voyage, voyage', year: 1986 },
      { media: 'live/audio/w40.mp4', gain: 1.82, a: 'Barry Manilow — Copacabana', year: 1978 },
  ],
};

// Games the host can open. The first one is the default.
export const SETS = [
  { id: 'world', title: 'Вокруг света (Hitster, 30 песен)', rounds: [WORLD_TIMELINE_ROUND] },
  { id: 'alphabet', title: 'Музыкальный алфавит', rounds: ALPHABET_ROUNDS },
  { id: 'timeline', title: 'Лента времени (Hitster)', rounds: [TIMELINE_ROUND] },
  { id: 'cinema', title: 'Музыка в кино', rounds: CINEMA_ROUNDS },
  { id: 'main', title: 'Основная игра', rounds: ROUNDS },
  { id: 'romantic', title: 'Romantic Collection', rounds: ROMANTIC_ROUNDS },
];
