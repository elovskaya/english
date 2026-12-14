# Units 5–6: подготовка к контрольной

Интерактивная страница для подготовки к контрольной по **Business Result Advanced**, Units 5 (Teamwork) и 6 (Progress).

## Что внутри
- Словарь (скрывается кнопкой, есть поиск)
- Vocabulary practice: слово по первой букве, предлоги, коллокации
- Grammar: Adding emphasis, Adverbs to qualify attitudes, Linking devices
- Speaking в формате Cambridge C1 с примерами ответов
- Writing: как писать proposal и образец ответа
- Нажатие на английское слово показывает перевод

## Структура
```
index.html        – разметка страницы
css/style.css     – стили
js/content.js     – словарь, теория, упражнения (редактировать здесь)
js/glossary.js    – словарь для перевода по клику
js/app.js         – логика страницы
.nojekyll         – отключает обработку Jekyll на GitHub Pages
```

## Как опубликовать на GitHub Pages
1. Создай новый репозиторий на GitHub (например, `english-test-prep`).
2. Загрузи **все файлы и папки** из архива в корень репозитория (Add file → Upload files, перетащи содержимое папки, не саму папку).
3. Открой **Settings → Pages**, в разделе *Build and deployment* выбери *Deploy from a branch*, ветка `main`, папка `/ (root)`, нажми **Save**.
4. Через 1–2 минуты страница будет доступна по адресу `https://<твой-логин>.github.io/<имя-репозитория>/`.

Локально страницу можно открыть, просто дважды кликнув `index.html`.
