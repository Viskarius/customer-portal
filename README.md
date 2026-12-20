## Быстрый старт
```bash
cp .env.example .env        # один раз: локальные секреты, в git не попадают
docker compose up --build   # → http://localhost:8080
```
Опциональный бэкенд-каркас (PostgreSQL 16 + схема, пароль из `.env`):
```bash
docker compose --profile backend up
```