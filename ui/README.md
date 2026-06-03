# 커피 주문 앱 — 프론트엔드 (ui)

React + Vite 기반 프론트엔드입니다. [docs/PRD.md](../docs/PRD.md)를 참고해 주문하기·관리자 화면을 구현합니다.

## 기술 스택

- React 18
- JavaScript (JSX, `.jsx`)
- Vite 6

## 시작하기

```bash
cd ui
npm install
npm run dev
```

브라우저에서 Vite가 안내하는 주소(기본 `http://localhost:5173`)로 접속합니다.

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 (`dist/`) |
| `npm run preview` | 빌드 결과 미리보기 |
| `npm run lint` | ESLint 검사 |

## 폴더 구조

```
ui/
├── public/          # 정적 파일
├── src/
│   ├── assets/      # 이미지 등
│   ├── App.jsx      # 루트 컴포넌트
│   ├── main.jsx     # 엔트리
│   └── index.css    # 전역 스타일
├── index.html
└── vite.config.js
```
