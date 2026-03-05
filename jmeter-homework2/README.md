# JMeter Performance Testing - QA Pro REST App

## Середовище
- Сервер: localhost:3001 (Docker)
- ServerAgent: localhost:4444 (CPU/RAM моніторинг)

## Структура тест-плану
- **User Defined Variables** — BASE_URL і PORT винесені у змінні
- **CSV Data Set Config** — параметризовані імена та вік (10 записів)
- **JSON Extractor** — кореляція: автоматичне витягування characterId після POST
- **5 HTTP запитів**: GET /characters, POST /character, GET /character/id, PUT /character/id, DELETE /character/id
- **PerfMon** — моніторинг CPU і RAM під час тестів

## Результати

| Сценарій | Юзери | Avg мс | Error% |
|---|---|---|---|
| Load Test | 100 | 1 мс | 0% |
| Load Test | 500 | 1 мс | 0% |
| Stress Test | 2000 | 600 мс | 0.10% |

## Вузькі місця
- Сервер стабільно тримає до 500 юзерів з Avg 1 мс
- При 2000 юзерах час відповіді зростає до 600 мс (x600)
- Поодинокі таймаути (Max 112316 мс) при піковому навантаженні

## Рекомендації
- Додати кешування GET запитів на сервері
- Оптимізувати роботу з масивом даних (замінити на БД)
- Розглянути горизонтальне масштабування при навантаженні >1000 юзерів
