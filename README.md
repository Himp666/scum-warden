![Scum Warden](screenshots/banner.png)

# Scum Warden

**Офлайн-инструмент администратора SCUM.** Каталог предметов, карта острова, меню NPC,
пресеты и управление сервером — в одном окне, без интернета и без вмешательства в файлы игры.

![версия](https://img.shields.io/github/v/release/Himp666/scum-warden?label=%D0%B2%D0%B5%D1%80%D1%81%D0%B8%D1%8F&color=c4622a)
![платформа](https://img.shields.io/badge/Windows-10%2F11-0078d4)
![.NET](https://img.shields.io/badge/.NET-4.8-512bd4)
![язык](https://img.shields.io/badge/%D1%8F%D0%B7%D1%8B%D0%BA-RU%20%2F%20EN-4c9a2a)

🌐 **Сайт:** [scumwarden.ru](https://scumwarden.ru) · 📥 **Скачать:** [Releases](https://github.com/Himp666/scum-warden/releases/latest)

---

## Что это

Scum Warden — настольная программа для Windows, которая заменяет ручное перебивание
админ-команд в чат SCUM. Она находит окно игры, отправляет готовые команды через консоль
администратора и показывает всё, что нужно админу, в своём окне: предметы с картинками,
конструктор контейнеров, карту острова с точками, списки NPC, погоду и время.

- **Полностью офлайн.** Интернет нужен только для проверки обновлений — и его можно отключить.
- **Ничего не меняет в игре.** Не трогает файлы SCUM, не обходит античит, не требует модов.
- **Одна папка.** Программа, данные и настройки лежат рядом, установка пользовательская (без прав администратора).

## Что нового в 1.8.1

- **Навыки в русской версии SCUM:** `#SetSkillLevel` теперь получает точные русские названия
  навыков (`Драка`, `Оружие ближнего боя`, `Снайперская стрельба`, `Мототехника`, `Стойкость`,
  `Земледелие`…), многословные — в кавычках. Все 23 подписи обновлены; остальные команды не
  затронуты.
- **EN-интерфейс:** отправляются английские названия, как раньше. Если в вашей локализованной
  игре команда работает иначе или не срабатывает — напишите через форму обратной связи (конверт
  в правом верхнем углу), указав язык игры, язык интерфейса, что сделали и что произошло.

## Что нового в 1.8.0

- **«Контейнеры» — вкладка «ПРЕСЕТЫ / КОНТЕЙНЕРЫ»:** 474 контейнера и 2583 предмета. Выбираете
  контейнер, собираете содержимое — программа считает ячейки, вес с учётом стаков и лимит и
  показывает жадную раскладку с поворотами. Есть «Комплекты 1…99», «Заполнить» и именованные
  шаблоны контейнеров (`containers_templates.json`).
- **Честный ответ игры:** после отправки программа читает `SCUM.log`. Отказ «not allowed to be
  spawned» показывается красным статусом с причиной, а не выдаётся за успех; для `#SpawnItem`
  подтверждается строками `Spawned`, для `#SpawnInventoryFullOf` без отказа — «SCUM принял
  команду».
- **Индикатор окна SCUM:** в шапке — зелёный кружок «SCUM запущен» или красный «окно SCUM не
  найдено»; состояние обновляется раз в секунду.
- **Русский язык:** 2729 русских названий предметов (поиск по RU/EN/ID) и русские подписи
  аргументов команд.
- **Каталог:** добавлены «Слёзы Феникса» (`Phoenix_Tears` ×3, `Phoenix_Tears_Small` ×1) — всего
  3070 предметов; массовый спавн одинаковых предметов одной командой `#SpawnItem <id> <count>`.
- **Мелочи:** выровнена строка поиска; заполнены пустые зоны «Пресетов» и «Контейнеров».

![Каталог Scum Warden 1.8.0](screenshots/items.png)

## Возможности

### Каталог предметов

- **3070 предметов** с иконками из игры, разбитые на 12 категорий с собственными иконками
  в меню и понятным порядком
  (Оружие → Гранаты → Взрывчатка → Еда → Медицина → Транспорт → Одежда → Лагерь → Стройка →
  Фермерство → Рыбалка → Разное).
- **Иерархия оружия:** клик по стволу открывает его подменю — магазины, патроны, прицелы,
  глушители, фонари, маскировка, штыки и прочее. Пустые секции не показываются.
- **Иерархия транспорта:** 19 машин, у каждой свои узлы — двери, колёса, свет, кузов, броня,
  сиденья, хранилища, запчасти. Нерабочий спортбайк и его запчасти скрыты из каталога.
- Поиск по названию, выдача по одной кнопке, счётчик количества, настраиваемая задержка отправки.

![Каталог предметов](screenshots/items.png)

### Одежда

- **824 записи** в четырёх разделах: гражданская (578), военная (227), маскхалаты (12), химзащита (7).
- **Фильтры по цветам:** цвет стоит в названии предмета, ПКМ по карточке → «Показать: <цвет>».
- **Кнопки слотов с иконками** — видно, какая вещь и в какой слот надевается.
- **Размер карточек S / M / L** выбирается в настройках.

### Карта острова

- **8277 объектов, 111 типов** — бункеры, аванпосты, магазины, вода, лут, транспорт, растения.
- **Кластеры на дальнем плане:** вместо «конфетти» из точек — кружки со счётчиком, клик приближает.
- **Пресеты фильтра:** `ВСЁ · МЕСТА · ЛУТ · ТРАНСПОРТ · РАСТЕНИЯ` — один клик вместо десятков галочек.
- **Список групп точек** справа: «тип • сектор», поиск, раскрытие точек группы, двойной клик —
  приблизить к группе, правый клик — «только этот тип».
- **Масштабная линейка** в метрах и километрах, плавный зум колесом.
- Клик по карте → координаты и **ТЕЛЕПОРТ** (`#Teleport X Y Z`), сетка 5×5 как в игре.

![Карта острова](screenshots/map.png)

### Меню NPC

- **27 кукол, 14 животных, 20 вооружённых** — с портретами, русскими названиями и настоящими `BP_`-id.
- Группы по типам (гражданские, военные, радиационные…), поиск, счётчик количества.
- Быстрые команды: случайные куклы и животные, уборка NPC и кукол в радиусе 50 м.

![Меню NPC](screenshots/npc.png)

### Сервер: время и погода

- **Время:** двухкольцевой циферблат (минуты снаружи, часы внутри), пресеты, ручной ввод, `#SetTime`.
- **Погода:** шкала `0.0 … 1.0` на фоне панорамы «ясно → дождь → шторм», снятой в игре, —
  видно, что именно произойдёт на острове. Команда `#SetWeather`.

![Погода](screenshots/weather.png)

### Пресеты

- Наборы предметов: до 20 предметов в пресете, до 20 пресетов.
- Иконки (пиксель-арт) или своя картинка, миниатюры предметов, выдача одной кнопкой очередью.

![Пресеты](screenshots/presets.png)

### Контейнеры

- **474 контейнера и 2583 предмета**: рюкзаки, куртки, сундуки, шкафы и зарядки. Слева — поиск
  и выбор контейнера, справа — содержимое одного комплекта, сетка-раскладка и счётчики ячеек и веса.
- **Прогноз и лимиты:** ячейки и вес считаются с учётом стаков; «Комплекты 1…99» и «Заполнить»
  наполняют контейнер до первого неполного комплекта. Лимиты выяснены для всех: 470 с числовым
  лимитом и 4 без лимита веса (`Battery_Charger_Small/Medium/Large`, `TraderDepot`).
- **Шаблоны:** до 50 именованных шаблонов (контейнер + предметы + комплекты + Fill) в
  `containers_templates.json` рядом с exe; `presets.json` не трогается.
- **Честный статус:** отказ игры (`not allowed to be spawned`) виден красным, принятая команда —
  «SCUM принял команду»; статус пишется в `sat_log.txt`.
- **Заспавнить в игру:** одна кнопка отправляет готовую команду `#SpawnInventoryFullOf` в окно SCUM.

![Контейнеры](screenshots/containers.png)

### Команды (247)

- Вкладка **КОМАНДЫ**: 247 админ-команд SCUM в 16 категориях — поиск, избранное, «ОТЛАДКА»,
  подтверждение опасных команд, предпросмотр и отправка в игру.
- **Автозаполнение аргументов:** живые списки предметов, NPC и транспорта, числа с диапазонами,
  `please` и дефолт `Count = 1`, координаты кнопкой «ВЗЯТЬ С КАРТЫ», `true/false` тумблерами.
- Ничего дополнительно ставить не нужно — вкладка встроена в программу.

![Команды](screenshots/commands.png)

### Свои команды

- **Конструктор команд для модовых серверов.** В разделе «Свои команды» можно собрать любую
  команду: `#`, `!`, `/` или без префикса; текст в `{фигурных скобках}` становится полем ввода.
  Один аргумент можно использовать несколько раз.
- **Аргументы:** Текст, Число, Выбор из своего списка значений и Игрок. У каждого —
  обязательность и значение по умолчанию; для выбора — свои варианты через `|`; для игрока —
  подстановка SteamID или ника из списка, который уже знает «Контроль».
- **Куда отправлять:** В игру (F9), RCON или SSA Bridge. Цель переключается в карточке;
  RCON и SSA используют живое подключение из «Контроля». Если подключён другой транспорт
  или связи нет — программа объяснит, что сделать.
- **Хранение и обмен:** `commands_custom.json` рядом с exe, обновления его не трогают;
  число команд не ограничено. Экспорт сохраняет весь набор, импорт добавляет новые команды
  к текущим и пропускает функциональные дубли.
- При большом числе аргументов блок в карточке прокручивается колесом мыши.

![Свои команды](screenshots/custom.png)

### Контроль сервера

- Вкладка **КОНТРОЛЬ**: список игроков, спавн предмета выбранному игроку, кик/бан, телепорт
  «к игроку» и «ко мне», объявление в чат — **без входа в игру**.
- **Два транспорта на выбор:** **SSA Bridge** (серверный мод scumsa.com) или **RCON**
  (Source RCON: хост, порт 28015, пароль — без аккаунтов и лицензий).
- **RCON-терминал:** любая команда серверу и её ответ строками — и для отладки, и для тех,
  кто привык работать руками.
- **Автодополнение предметов** прямо в поле BP-id: печатаете «ак» — предлагает AKM, AK-15, AK-47,
  магазины и обвесы. Понимает русскую раскладку через транслитерацию.
- **Вкладка «Журнал»:** действия админа, вход/выход игроков, ошибки и чат; фильтры, поиск,
  экспорт в CSV.
- **СЕРВЕР → ФАЙЛЫ:** весь `ServerSettings.ini` — 437 ключей, кнопки разделов, поиск, режим
  «только основные», человеческие описания и подсказки значений, сохранение только изменённых
  строк с бэкапом.
- **СЕРВЕР → СПИСКИ:** `AdminUsers`, `ServerSettingsAdminUsers`, `BannedUsers`, `WhitelistedUsers` —
  правка и сохранение с бэкапом.
- Бридж: нужен свой сервер с доступом к файлам; в окне есть пошаговая инструкция «Как это включить?».
  Аренда только с веб-панелью не подойдёт; на бесплатной лицензии бриджа игроки видят одну строку
  в чате при заходе.
- Границы RCON показаны честно: спавн на игрока и телепорт умеет только SSA Bridge.
- Программа остаётся офлайн-инструментом: без бриджа и RCON всё работает как раньше.

### Оформление

- 4 темы: Graphite, Steel, Olive и Convict (по умолчанию) + 6 акцентных цветов.
- Свои кнопки, скругления, плавные анимации; их можно выключить в настройках.
  Окно растягивается за края и углы, разворачивается на рабочую область, а в свёрнутом
  виде превращается в круглый значок с логотипом.
- «Главная» — «Пульт» с HUD-строкой, четырьмя плитками и последними действиями;
  на карте — плавающие кнопки масштаба, «вписать» и «скрыть панели».
- Новый экран загрузки с бликом.
- Окно можно держать поверх остальных окон; когда SCUM в фокусе, оно не мешает вводу.
- Настройки открываются встроенной страницей в основном окне, с возвратом на прежнюю вкладку.

### Русский и английский

- Переключатель **RU / EN** в настройках: `Настройки → Язык интерфейса`.
- Переводится всё: окна, вкладки, карта, NPC, транспорт и описания всех 247 команд.
- Названия типов точек, NPC и транспорта подставляются из словаря данных — при обновлении базы
  достаточно пополнить `data\loc_data.json`.
- Поиск понимает оба языка: и русские, и английские названия.
- **Русские названия предметов:** 2729 имён каталога; поиск идёт по русскому имени, английскому
  имени и ID, а команды спавна и EN-режим не изменены.
- **Русские подписи аргументов команд:** переведены все 135 имён параметров и 58 из 69 значений
  выпадающих списков; для обычных options в игру уходит исходный токен.
- **Навыки `#SetSkillLevel` и язык игры:** в RU-интерфейсе отправляются точные русские названия
  навыков (многословные — в кавычках), в EN-интерфейсе — английские. Проверено на русской версии
  SCUM; если в вашей игре команда работает иначе, напишите через форму обратной связи (конверт
  в правом верхнем углу), указав язык игры, язык интерфейса и что произошло.
- Язык применяется после перезапуска; настройки, пресеты и избранные команды сохраняются.

## Скачать

**Последняя версия — 1.8.1** (опубликована 27.12.2026).

| Файл | Размер |
|---|---|
| `ScumWarden_Setup_v1.8.1.exe` | 36 777 984 Б (~35,1 МБ) |
| `ScumWarden_v1.8.1.zip` | 36 604 817 Б (~34,9 МБ) |

Готовые файлы — в разделе **[Releases](https://github.com/Himp666/scum-warden/releases/latest)**.

**Вариант 1 — установщик (рекомендуется)**

1. Скачайте `ScumWarden_Setup_vX.Y.Z.exe`.
2. Запустите: мастер покажет лицензию, предложит папку и поставит ярлыки.
3. Программа появится в «Пуске» и в списке установленных приложений.

Установка пользовательская, права администратора не нужны: файлы кладутся в `%LOCALAPPDATA%\ScumWarden`.

**Вариант 2 — портативный архив**

1. Скачайте `ScumWarden_vX.Y.Z.zip`.
2. Распакуйте **целиком** в любую папку.
3. Запустите `ScumWarden.exe`.

> Не вытаскивайте один exe из архива: программе нужны папки `data` и `Images` рядом с ним.

**Контрольные суммы SHA256.** К релизу 1.8.1 приложен файл `SHA256SUMS_v1.8.1.txt` — в нём две
строки: хеш установщика и хеш архива. Проверить скачанный файл можно так:

```powershell
Get-FileHash .\ScumWarden_Setup_v1.8.1.exe -Algorithm SHA256
```

или в cmd:

```
certutil -hashfile ScumWarden_Setup_v1.8.1.exe SHA256
```

Сверьте полученный хеш со строкой в `SHA256SUMS_v1.8.1.txt`. Если совпало — файл дошёл целиком
и не подменён. Для архива после распаковки может понадобиться «Разблокировать» в свойствах
(или `Unblock-File`) — так Windows перестанет считать файл скачанным из интернета.

**Почему Windows пишет «неизвестный издатель».** Программа не подписана кодом: OV-сертификат стоит
в очереди. Windows и SmartScreen предупреждают о неизвестном издателе, потому что
не могут проверить подпись, — это не признак вируса. Ориентир для проверки: контрольная сумма из
релиза и источник загрузки — только `github.com/Himp666/scum-warden` или `scumwarden.ru`.

## Требования

- Windows 10 / 11 (64-bit)
- .NET Framework 4.8 (в Windows 10/11 уже установлен)
- SCUM в оконном режиме — команды уходят в окно игры
- Права администратора на сервере (для самих команд)

## Как это работает

Программа находит окно игры и передаёт в него готовые команды через консоль администратора
(`#SpawnItem`, `#SetTime`, `#SetWeather`, `#Teleport`, `#SpawnZombie` и другие) — как если бы вы
вводили их руками. Файлы игры не изменяются, память не читается, античит не затрагивается.
Данные предметов, карты и NPC лежат локально в папке `data` и приходят вместе с программой.

## Обновления

Программа сама проверяет новые версии раз в сутки (проверку можно выключить в настройках).
Если GitHub API недоступен, срабатывает фолбэк — проверка идёт без него.
Обновление заменяет только сам exe: ваши `settings.json`, `presets.json`, `commands_custom.json`,
папки `data` и `Images` остаются нетронутыми.

## Частые вопросы

**Антивирус ругается на exe.**
Программа обфусцирована, чтобы её не разбирали на части, — из-за этого бывают ложные срабатывания.
Добавьте папку программы в исключения или скачайте файл заново с этой страницы.

**Программа не видит игру.**
Запустите SCUM в оконном режиме (не в полноэкранном). Если игра запущена от администратора,
программу тоже нужно запустить от администратора.

**Где посмотреть, что произошло?**
Лог лежит рядом с программой: `sat_log.txt`. Там видно каждую отправленную команду и её результат.

**У меня модовый сервер. Можно добавить свои команды?**
Да. Во вкладке «Команды» есть раздел «Свои команды»: соберите шаблон, задайте аргументы
и выберите цель — игру (F9), RCON или SSA Bridge. Свои команды хранятся локально в
`commands_custom.json`, не зависят от обновлений и экспортируются/импортируются файлом.

**Можно ли заспавнить предмет в выбранную точку карты?**
Команда `#SpawnItem` координат не принимает: предмет появляется у администратора. На сервере
с SSA Bridge вкладка **КОНТРОЛЬ** умеет спавнить предмет прямо выбранному игроку — это максимум,
что позволяет движок без своего мода.

**Почему программа обфусцирована?**
Это не про сокрытие «секретов», а про защиту работы. Мы вкладывали в программу месяцы, а отдаём её
бесплатно — обфускация не даёт разобрать её на части и выдать за свою или перепродать.
При этом от вас ничего не скрыто: программа не читает память игры, не меняет её файлы и никуда
не отправляет данные; всё, что она делает, видно в логе `sat_log.txt`. Открыто всё остальное:
версии, контрольные суммы, список изменений, база команд и карта. Если антивирус ругается —
это типичная реакция на обфускацию; сверьте хеш из релиза.

**Как сменить язык?**
`Настройки → Язык интерфейса` → Русский / English, затем перезапустите программу. Настройки, пресеты
и избранные команды при этом сохраняются.

**Нужен ли интернет?**
Нет. Программа полностью офлайн: обновление, карта, предметы и NPC — всё хранится локально.

**Это мод?**
Нет, это внешняя программа для админа. Она не устанавливается в игру.

## Обратная связь

- Сообщество в Lolka: **https://lolka.gg/19FuuUKIO** — там разбор проблем, идеи и анонсы
- Сообщество в Discord: **https://discord.gg/E4aD5sduza** — те же каналы, правила и информация
- Почта: **ScumWardenfeedback@yandex.ru**
- Ошибки и предложения: [Issues](../../issues)

В письме укажите версию программы (видно в «Настройки → О программе») и приложите `sat_log.txt`.

## Лицензия

Программа бесплатная и распространяется «как есть». Полный текст — в файле `data/eula.txt`
и в программе: **Настройки → О программе → Лицензия**.

Scum Warden не связан с Gamepires, Jagex или Devolver Digital.
SCUM и все игровые материалы принадлежат их правообладателям.

---

<details>
<summary><b>🇬🇧 English version</b></summary>

<br>

# Scum Warden

**Offline admin tool for SCUM.** Item catalog, container planner, island map, NPC menu, presets and
server control — in one window, without the internet and without touching the game files.

🌐 **Website:** [scumwarden.ru](https://scumwarden.ru) · 📥 **Download:** [Releases](https://github.com/Himp666/scum-warden/releases/latest)

---

## What it is

Scum Warden is a Windows desktop app that replaces typing admin commands into the SCUM chat by
hand. It finds the game window, sends ready-made commands through the admin console and shows
everything an admin needs in one window: items with icons, a container planner, an island map with
markers, NPC lists, weather and time.

- **Fully offline.** The internet is only needed to check for updates — and that can be turned off.
- **Doesn't change anything in the game.** It doesn't touch SCUM files, doesn't bypass the
  anti-cheat and doesn't require mods.
- **One folder.** The app, data and settings live together; installation is per-user (no
  administrator rights required).

## What's new in 1.8.1

- **Skills in the Russian SCUM build:** `#SetSkillLevel` now receives the exact Russian skill names
  (`Драка`, `Оружие ближнего боя`, `Снайперская стрельба`, `Мототехника`, `Стойкость`,
  `Земледелие`…); multi-word names are quoted. All 23 labels were updated; other commands are
  unchanged. Tested only in the Russian SCUM build.
- **English UI:** English skill names are still sent, as before. If the command behaves differently
  or doesn't work in your localized game, please report it via the in-app feedback form (the
  envelope icon in the top-right corner), including your game language, interface language, what
  you did and what happened.

## What's new in 1.8.0

- **Containers — the "PRESETS / CONTAINERS" tab:** 474 containers and 2,583 items. Pick a container,
  assemble its contents — the app counts cells, weight (taking stacks into account) and the weight
  limit, and shows a greedy layout with rotations. Includes "Kits 1…99", "Fill" and named container
  templates (`containers_templates.json`).
- **Honest feedback from the game:** after sending, the app reads `SCUM.log`. A refusal
  "not allowed to be spawned" is shown as a red status with the reason instead of looking like a
  success; `#SpawnItem` is confirmed by `Spawned` lines, and `#SpawnInventoryFullOf` without a
  refusal shows "SCUM accepted the command".
- **SCUM window indicator:** in the header — a green dot "SCUM running" or a red dot
  "SCUM window not found"; the state refreshes once a second.
- **Russian language:** 2,729 Russian item names (search by RU/EN/ID) and Russian labels for command
  arguments.
- **Catalog:** added Phoenix Tears (`Phoenix_Tears` ×3, `Phoenix_Tears_Small` ×1) — 3,070 items in
  total; bulk spawning of identical items with a single `#SpawnItem <id> <count>` command.
- **Small touches:** the search bar is aligned; the empty areas of Presets and Containers are
  filled in.

![Scum Warden 1.8.0 item catalog](screenshots/items.png)

## Features

### Item catalog

- **3,070 items** with in-game icons, split into 12 categories with their own menu icons and a clear
  order (Weapons → Grenades → Explosives → Food → Medical → Transport → Clothing → Camping →
  Building → Farming → Fishing → Misc).
- **Weapon hierarchy:** clicking a weapon opens its submenu — magazines, ammo, scopes, suppressors,
  flashlights, camouflage, bayonets and more. Empty sections are hidden.
- **Vehicle hierarchy:** 19 vehicles, each with its own parts — doors, wheels, lights, body, armor,
  seats, storage, spare parts. The non-spawning Sportbike and its parts are hidden from the catalog.
- Search by name, one-click spawn, quantity counter, adjustable sending delay.

![Item catalog](screenshots/items.png)

### Clothing

- **824 entries** in four sections: civilian (578), military (227), ghillie suits (12), hazmat (7).
- **Color filters:** the color is shown in the item name; right-click a card → "Show: <color>".
- **Slot buttons with icons** — you can see which item goes into which slot.
- **Card size S / M / L** is selectable in Settings.

### Island map

- **8,277 markers, 111 types** — bunkers, outposts, traders, water, loot, vehicles, plants.
- **Clusters at low zoom:** instead of a confetti of dots — circles with a count; click to zoom in.
- **Filter presets:** `ALL · PLACES · LOOT · VEHICLES · PLANTS` — one click instead of dozens of
  checkboxes.
- **Group list on the right:** "type • sector", search, expand a group's points, double-click to
  zoom to a group, right-click → "this type only".
- **Scale bar** in metres and kilometres, smooth wheel zoom.
- Click on the map → coordinates and **TELEPORT** (`#Teleport X Y Z`); a 5×5 grid like in the game.

![Island map](screenshots/map.png)

### NPC menu

- **27 puppets, 14 animals, 20 armed NPCs** — with portraits, Russian names and real `BP_` IDs.
- Groups by type (civilian, military, radiation…), search, quantity counter.
- Quick commands: random puppets and animals, cleanup of NPCs and puppets within a 50 m radius.

![NPC menu](screenshots/npc.png)

### Server: time and weather

- **Time:** a two-ring dial (minutes outside, hours inside), presets, manual input, `#SetTime`.
- **Weather:** a `0.0 … 1.0` gauge over a panorama "clear → rain → storm" captured in the game —
  you can see exactly what will happen on the island. Command `#SetWeather`.

![Weather](screenshots/weather.png)

### Presets

- Item sets: up to 20 items per preset, up to 20 presets.
- Icons (pixel art) or a custom image, item thumbnails, one-click sending as a queue.

![Presets](screenshots/presets.png)

### Containers

- **474 containers and 2,583 items**: backpacks, jackets, chests, cabinets and chargers. On the
  left — search and container selection; on the right — the contents of one kit, a layout grid and
  cell/weight counters.
- **Forecast and limits:** cells and weight are calculated with stacks in mind; "Kits 1…99" and
  "Fill" fill the container up to the first incomplete kit. Weight limits are known for every
  container: 470 with a numeric limit and 4 with no weight limit (`Battery_Charger_Small/Medium/Large`,
  `TraderDepot`).
- **Templates:** up to 50 named templates (container + items + kits + Fill) in
  `containers_templates.json` next to the exe; `presets.json` is not touched.
- **Honest status:** a refusal from the game (`not allowed to be spawned`) is shown in red, an
  accepted command shows "SCUM accepted the command"; the status is written to `sat_log.txt`.
- **Spawn in game:** one button sends the ready-made `#SpawnInventoryFullOf` command to the SCUM
  window.

![Containers](screenshots/containers.png)

### Commands (247)

- **COMMANDS** tab: 247 SCUM admin commands in 16 categories — search, favorites, "DEBUG",
  confirmation for dangerous commands, preview and send to the game.
- **Argument autocomplete:** live lists of items, NPCs and vehicles, numbers with ranges, `please`
  and the default `Count = 1`, coordinates via the "TAKE FROM MAP" button, `true/false` toggles.
- Nothing else to install — the tab is built into the app.

![Commands](screenshots/commands.png)

### Custom commands

- **Command builder for modded servers.** In "Custom commands" you can assemble any command: `#`,
  `!`, `/` or no prefix; text in `{curly braces}` becomes an input field. The same argument can be
  used multiple times.
- **Arguments:** Text, Number, Choice from your own list, and Player. Each has required/default
  settings; for Choice — your own options separated by `|`; for Player — SteamID or nickname
  substitution from the list already known to Server Control.
- **Where to send:** To the game (F9), RCON or SSA Bridge. The target is switched right in the card;
  RCON and SSA use the live connection from Server Control. If another transport is connected or
  there is no connection, the app explains what to do.
- **Storage and sharing:** `commands_custom.json` next to the exe; updates never touch it; the number
  of commands is unlimited. Export saves the whole set, import adds new commands to the existing
  ones and skips functional duplicates.
- With many arguments, the block in the card scrolls with the mouse wheel.

![Custom commands](screenshots/custom.png)

### Server control

- **CONTROL** tab: player list, spawning an item for a selected player, kick/ban, "to player" and
  "to me" teleport, chat announcement — **without entering the game**.
- **Two transports to choose from:** **SSA Bridge** (server mod from scumsa.com) or **RCON**
  (Source RCON: host, port 28015, password — no accounts or licenses).
- **RCON terminal:** any command to the server and its response line by line — for debugging and
  for those who prefer doing things manually.
- **Item autocomplete** right in the BP-ID field: type "ak" — it suggests AKM, AK-15, AK-47,
  magazines and attachments. It understands the Russian keyboard layout through transliteration.
- **Journal tab:** admin actions, player join/leave, errors and chat; filters, search, CSV export.
- **SERVER → FILES:** the whole `ServerSettings.ini` — 437 keys, section buttons, search, "main only"
  mode, human-readable descriptions and value hints, saving only changed lines with a backup.
- **SERVER → LISTS:** `AdminUsers`, `ServerSettingsAdminUsers`, `BannedUsers`, `WhitelistedUsers` —
  edit and save with a backup.
- Bridge: requires your own server with file access; the window has a step-by-step guide "How to
  enable this?". A hosting plan with only a web panel won't work; on the free bridge license players
  see one line in chat when they join.
- RCON limitations are shown honestly: spawning on a player and teleport are only supported by SSA
  Bridge.
- The app remains an offline tool: without a bridge or RCON everything works as before.

### Interface

- 4 themes: Graphite, Steel, Olive and Convict (default) + 6 accent colors.
- Custom buttons, rounded corners, smooth animations; they can be disabled in Settings. The window
  can be resized from any edge or corner, maximized to the work area, and in collapsed mode turns
  into a round logo icon.
- "Home" is the Dashboard with a HUD line, four tiles and recent actions; the map has floating zoom,
  "fit" and "hide panels" buttons.
- New loading screen with a glare effect.
- The window can stay on top of other windows; when SCUM is in focus, it doesn't interfere with
  input.
- Settings open as a built-in page in the main window, returning to the previous tab.

### Russian and English

- **RU / EN** switch in Settings: `Settings → Interface language`.
- Everything is translated: windows, tabs, map, NPCs, vehicles and descriptions of all 247 commands.
- Point-type, NPC and vehicle names come from the data dictionary — when updating the database,
  just add to `data\loc_data.json`.
- Search understands both languages: Russian and English names.
- **Russian item names:** 2,729 catalog names; search works by Russian name, English name and ID;
  spawn commands and EN mode are unchanged.
- **Russian command argument labels:** all 135 parameter names and 58 of 69 dropdown values are
  translated; for regular options the original token is sent to the game.
- **`#SetSkillLevel` skills and game language:** the RU interface sends exact Russian skill names
  (multi-word names quoted), the EN interface sends English names. Verified on the Russian SCUM
  build; if the command behaves differently in your game, please write via the feedback form (the
  envelope icon in the top-right corner), specifying your game language, interface language and
  what happened.
- Language is applied after restart; settings, presets and favorite commands are preserved.

## Download

**Latest version — 1.8.1** (released 27 Dec 2026).

| File | Size |
|---|---|
| `ScumWarden_Setup_v1.8.1.exe` | 36,777,984 B (~35.1 MB) |
| `ScumWarden_v1.8.1.zip` | 36,604,817 B (~34.9 MB) |

Ready-to-download files are in the **[Releases](https://github.com/Himp666/scum-warden/releases/latest)** section.

**Option 1 — installer (recommended)**

1. Download `ScumWarden_Setup_vX.Y.Z.exe`.
2. Run it: the wizard shows the license, offers a folder and creates shortcuts.
3. The app appears in the Start menu and in the installed applications list.

Installation is per-user, no administrator rights are required: files go to `%LOCALAPPDATA%\ScumWarden`.

**Option 2 — portable archive**

1. Download `ScumWarden_vX.Y.Z.zip`.
2. Extract it **completely** into any folder.
3. Run `ScumWarden.exe`.

> Don't extract just the exe from the archive: the app needs the `data` and `Images` folders next to it.

**SHA256 checksums.** Release 1.8.1 includes `SHA256SUMS_v1.8.1.txt` — two lines: the installer hash
and the archive hash. You can verify a downloaded file like this:

```powershell
Get-FileHash .\ScumWarden_Setup_v1.8.1.exe -Algorithm SHA256
```

or in cmd:

```
certutil -hashfile ScumWarden_Setup_v1.8.1.exe SHA256
```

Compare the resulting hash with the line in `SHA256SUMS_v1.8.1.txt`. If it matches, the file
arrived intact and wasn't replaced. For the archive, after extraction you may need to click
"Unblock" in Properties (or run `Unblock-File`) — then Windows will stop treating the file as
downloaded from the internet.

**Why Windows says "unknown publisher".** The app is not code-signed: an OV certificate is pending.
Windows and SmartScreen warn about an unknown publisher because they cannot verify the signature —
this is not a sign of a virus. For verification, use the checksum from the release and download
only from `github.com/Himp666/scum-warden` or `scumwarden.ru`.

## Requirements

- Windows 10 / 11 (64-bit)
- .NET Framework 4.8 (already installed on Windows 10/11)
- SCUM in windowed mode — commands are sent to the game window
- Administrator rights on the server (for the commands themselves)

## How it works

The app finds the game window and sends ready-made commands into it through the admin console
(`#SpawnItem`, `#SetTime`, `#SetWeather`, `#Teleport`, `#SpawnZombie` and others) — as if you typed
them by hand. Game files are not modified, memory is not read, the anti-cheat is not affected. Item,
map and NPC data are stored locally in the `data` folder and come with the app.

## Updates

The app checks for new versions once a day (the check can be disabled in Settings). If the GitHub
API is unavailable, a fallback without it is used. An update replaces only the exe: your
`settings.json`, `presets.json`, `commands_custom.json`, `containers_templates.json`, `data` and
`Images` remain untouched.

## FAQ

**Antivirus flags the exe.**
The app is obfuscated so it can't be disassembled — this sometimes causes false positives. Add the
app folder to your antivirus exclusions or download the file again from this page.

**The app doesn't see the game.**
Run SCUM in windowed mode (not fullscreen). If the game is running as administrator, the app must
also be run as administrator.

**Where can I see what happened?**
The log is next to the app: `sat_log.txt`. Every command sent and its result are visible there.

**I have a modded server. Can I add my own commands?**
Yes. In the Commands tab there is a "Custom commands" section: build a template, define arguments
and choose the target — game (F9), RCON or SSA Bridge. Custom commands are stored locally in
`commands_custom.json`, are independent of updates and can be exported/imported as a file.

**Can I spawn an item at a selected map point?**
`#SpawnItem` doesn't accept coordinates: the item appears at the administrator. On a server with SSA
Bridge the **CONTROL** tab can spawn an item directly on a selected player — that's the maximum the
engine allows without your own mod.

**Why is the app obfuscated?**
It's not about hiding "secrets", it's about protecting the work. We put months into the app and give
it away free — obfuscation prevents disassembling it and passing it off as someone else's or
reselling it. Nothing is hidden from you: the app doesn't read game memory, doesn't change its files
and doesn't send data anywhere; everything it does is visible in `sat_log.txt`. Everything else is
open: versions, checksums, changelog, command base and map. If antivirus complains — this is a
typical reaction to obfuscation; verify the hash from the release.

**How do I change the language?**
`Settings → Interface language` → Русский / English, then restart the app. Settings, presets and
favorite commands are preserved.

**Do I need the internet?**
No. The app is fully offline: updates check, map, items and NPCs — everything is stored locally.

**Is this a mod?**
No, it's an external admin tool. It isn't installed into the game.

## Feedback

- Community in Lolka: **https://lolka.gg/19FuuUKIO** — troubleshooting, ideas and announcements
- Community in Discord: **https://discord.gg/E4aD5sduza** — the same channels, rules and information
- Email: **ScumWardenfeedback@yandex.ru**
- Bugs and suggestions: [Issues](../../issues)

When writing, include the app version (shown in "Settings → About") and attach `sat_log.txt`.

## License

The app is free and provided "as is". The full text is in `data/eula.txt` and in the app:
**Settings → About → License**.

Scum Warden is not affiliated with Gamepires, Jagex or Devolver Digital.
SCUM and all game materials belong to their respective owners.

</details>
