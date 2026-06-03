# 커피 주문 앱 — 프론트엔드 (ui)

React + Vite 기반 프론트엔드입니다. [docs/PRD.md](../docs/PRD.md)를 참고해 주문하기·관리자 화면을 구현합니다.

## 기술 스택

- React 18
- JavaScript (JSX, `.jsx`)
- Vite 6
- Vitest (유틸 단위 테스트)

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
| `npm test` | Vitest 단위 테스트 |

## 데이터 저장

주문·재고·장바구니는 `localStorage`에 저장되어 새로고침 후에도 유지됩니다.

- `cozy-inventory`
- `cozy-orders`
- `cozy-cart`

## 메뉴 로딩 오류 테스트

메뉴 조회 실패 UI를 확인하려면 주소에 `?simulateMenuError=1`을 붙이세요.

예: `http://localhost:5173/?simulateMenuError=1`

## 폴더 구조

```
ui/
├── public/          # favicon 등 정적 파일
├── src/
│   ├── api/         # 메뉴 조회 (mock)
│   ├── assets/menus # 메뉴 이미지 (SVG)
│   ├── components/  # UI 컴포넌트
│   ├── context/     # Store, Cart 상태
│   ├── data/        # 메뉴·재고 시드
│   ├── hooks/       # useMenus 등
│   └── utils/       # 순수 함수 + 테스트
├── index.html
└── vite.config.js
```
