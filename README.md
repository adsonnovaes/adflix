# Adflix

Projeto criado durante a Imersão React da Alura. Front-end em React (Vite) e API fake com [json-server](https://github.com/typicode/json-server).

## Requisitos

- Node.js 20.19+ ou 22.12+

## Configuração

Copie `.env.example` para `.env` e ajuste a URL da API, se necessário:

```bash
cp .env.example .env
```

| Variável       | Descrição                                   | Padrão                  |
| -------------- | ------------------------------------------- | ----------------------- |
| `VITE_API_URL` | URL do json-server consumida pelo front-end | `http://localhost:8080` |

> Em produção, defina `VITE_API_URL` no ambiente de build apontando para o seu back-end.

## Scripts

| Comando           | Descrição                                                   |
| ----------------- | ----------------------------------------------------------- |
| `npm run dev`     | Sobe o front (http://localhost:3000) e a API (porta 8080)   |
| `npm run server`  | Sobe apenas a API (json-server com `db.json`)               |
| `npm start`       | Mesmo que `npm run server` (usado em produção)              |
| `npm run build`   | Gera o build de produção em `build/`                        |
| `npm run preview` | Serve o build localmente                                    |
| `npm run lint`    | Executa o ESLint                                            |
