# Деплой Quant Resilience на GitHub Pages

Время: ~15 минут один раз, дальше любое обновление = 2 команды.

## 1. Создать репозиторий (в браузере)

1. github.com/new - название: `quant-resilience`, видимость: **Public**
2. НЕ инициализировать с README (пустой репо)
3. Запомнить URL: `https://github.com/<username>/quant-resilience`

## 2. Залить проект

```bash
cd /Users/andrewd/Documents/AI/quant-resilience
git init
git add .
git commit -m "CRS-Lite v0.1: methodology, 3 profiles (Ethereum, Lighter, Aave)"
git branch -M main
git remote add origin https://github.com/<username>/quant-resilience.git
git push -u origin main
```

GitHub спросит логин/токен. Если попросит пароль - нужен Personal Access Token
(github.com -> Settings -> Developer settings -> Tokens -> Generate new token, scope: repo).

## 3. Включить Pages

1. Репо -> Settings -> Pages
2. Source: **Deploy from a branch**, Branch: `main` / `(root)` -> Save
3. Через 1-2 минуты сайтlive: `https://<username>.github.io/quant-resilience/`
4. Проверить: index.html грузится, data.js подтягивается, карточки рендерятся,
   ссылка "Full assessment report" открывает .md (GitHub отдаёт как текст - для MVP норм)

## 4. Приватность

`.gitignore` исключает `docs/outreach/` (черновики писем с заметками) и `outreach.ics`.
Публичными становятся: methodology.md, index.html, data.js, docs/assessments/, docs/RFC-001.
Перед первым push проверить: `git status` - outreach-файлов быть не должно.

## 5. Ежедневный цикл обновления

```bash
cd /Users/andrewd/Documents/AI/quant-resilience
# ... правишь data.js / assessments ...
git add . && git commit -m "update: <что изменилось>" && git push
```

Pages пересоберётся за ~30 секунд. Дата в data.js (CRS_META.updated) - не забудь.

## 6. Позже (по триггеру)

- **Свой домен**: Settings -> Pages -> Custom domain (quantresilience.io или .xyz),
  затем CNAME-запись у регистратора. Сначала проверить занятость домена и хэндла @quantresilience в X.
- **Оптимизация md-отчётов**: конвертация в HTML-страницы, когда пойдут трафик и цитирования.
- **RFC-002**: вынести данные в JSON + валидатор, когда будет третий-четвёртый проект.