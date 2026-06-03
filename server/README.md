# 커피 주문 앱 — 백엔드 (server)

Express.js 기반 API 서버입니다. [docs/PRD.md](../docs/PRD.md) 12절을 참고해 API를 구현합니다.

## 기술 스택

- Node.js (ES Modules)
- Express 4
- cors, dotenv

## 시작하기

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

- API: `http://localhost:3000/api`
- 헬스 체크: `http://localhost:3000/api/health`

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 (`--watch`로 파일 변경 시 재시작) |
| `npm start` | 프로덕션 실행 |
| `npm run db:init` | DB 생성·스키마 적용·시드 데이터 삽입 |

## 환경 변수 (`.env`)

| 변수 | 기본값 | 설명 |
|------|--------|------|
| `PORT` | `3000` | 서버 포트 |
| `NODE_ENV` | `development` | 실행 환경 |
| `CLIENT_ORIGIN` | `http://localhost:5173` | CORS 허용 Origin (`ui` Vite) |
| `DB_HOST` | `localhost` | PostgreSQL 호스트 |
| `DB_PORT` | `5432` | PostgreSQL 포트 |
| `DB_NAME` | `order_app` | 데이터베이스 이름 |
| `DB_USER` | `postgres` | DB 사용자 |
| `DB_PASSWORD` | — | DB 비밀번호 (로컬 값으로 변경) |

## 폴더 구조

```
server/
├── src/
│   ├── index.js          # 엔트리
│   ├── app.js            # Express 앱 설정
│   ├── config/env.js     # 환경 변수
│   ├── db/               # PostgreSQL 연결
│   ├── routes/           # API 라우트
│   └── middleware/       # 공통 미들웨어
├── sql/                  # 스키마 SQL
├── scripts/init-db.js    # DB 초기화
├── .env.example
└── package.json
```

## 프론트엔드와 함께 실행

터미널 1 — API:

```bash
cd server && npm run dev
```

터미널 2 — UI:

```bash
cd ui && npm run dev
```

## API 응답 형식 (PRD)

- 성공: `{ "data": ... }`
- 실패: `{ "error": { "message": "..." } }`
