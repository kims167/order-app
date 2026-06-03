# 커피 주문 앱 — PRD

와이어프레임: `assets/` (주문하기 화면, 관리자 화면 wf-2)

| 구분 | 절 |
|------|-----|
| 프론트엔드 | 4~10 |
| 백엔드 | **12** |
| 추후 검토 | 13 |

---

## 1. 프로젝트 개요

### 1.1 프로젝트 명
커피 주문 앱

### 1.2 프로젝트 목적
사용자가 커피 메뉴를 주문하고, 관리자가 주문을 관리할 수 있는 간단한 풀스택 웹 앱

### 1.3 개발 범위
- 주문하기 화면 (메뉴 선택 및 장바구니 기능)
- 관리자 화면 (재고 관리 및 주문 상태 관리)
- 백엔드 API (Node.js, Express, PostgreSQL) — **12절**
- 데이터를 생성/조회/수정/삭제할 수 있는 기능

## 2. 기술 스택
- 프론트엔드: HTML, CSS, 리액트, 자바스크립트
- 백엔드: Node.js, Express
- 데이터베이스: PostgreSQL

## 3. 기본 사항
- 프론트엔드와 백엔드를 따로 개발
- 기본적인 웹 기술만 사용
- 학습 목적이므로 사용자 인증이나 결제 기능은 제외
- 메뉴는 커피 메뉴만 있음

---

## 4. 공통 UI — 헤더

두 화면 모두 동일한 헤더 컴포넌트를 사용한다.

| 요소 | 설명 | 요구사항 |
|------|------|----------|
| 브랜드명 | `COZY` 텍스트 로고 | 좌측 정렬 |
| 탭: 주문하기 | 주문하기 화면 (`/` 또는 `/order`) | 해당 화면일 때 **활성** 표시(테두리/강조) |
| 탭: 관리자 | 관리자 화면 (`/admin`) | 해당 화면일 때 **활성** 표시 |

**동작**
- 탭 클릭 시 화면 전환(라우팅).
- 주문하기 ↔ 관리자 전환 시 **장바구니 등 주문하기 클라이언트 상태는 유지** 권장.
- 헤더·탭 UI는 두 화면에서 동일 컴포넌트 재사용 권장.

---

## 5. 주문하기 화면

### 5.1 화면 개요

| 항목 | 내용 |
|------|------|
| 화면명 | 주문하기 |
| URL (권장) | `/` 또는 `/order` |
| 역할 | 고객이 메뉴를 선택하고 장바구니에 담은 뒤 주문을 제출하는 메인 화면 |
| 연관 화면 | 관리자 (`/admin`) — 상단 탭으로 전환 |

### 5.2 목적 및 사용자

**목적**
- 판매 중인 커피 메뉴를 한눈에 보여 주고, 옵션을 선택해 장바구니에 담을 수 있게 한다.
- 장바구니 내용과 총 금액을 확인한 뒤 한 번에 주문을 접수한다.

**사용자**
- 매장을 이용하는 **일반 고객** (로그인·회원가입 없음)

**범위 밖**
- 결제·영수증·배송
- 사용자 인증
- 재고 수정, 주문 상태 변경 (관리자 화면, 6절)

### 5.3 화면 구조 (와이어프레임 기준)

화면은 **상단 헤더**, **중앙 메뉴 목록**, **하단 장바구니** 세 영역으로 구성한다.

```
┌─────────────────────────────────────────────────────────┐
│  COZY                    [ 주문하기 ]  [ 관리자 ]        │  ← 헤더
├─────────────────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ...            │
│  │  이미지  │  │  이미지  │  │  이미지  │                 │  ← 메뉴 카드 (가로 배치)
│  │  메뉴명  │  │  메뉴명  │  │  메뉴명  │                 │
│  │  가격    │  │  가격    │  │  가격    │                 │
│  │  설명    │  │  설명    │  │  설명    │                 │
│  │  옵션    │  │  옵션    │  │  옵션    │                 │
│  │ [담기]   │  │ [담기]   │  │ [담기]   │                 │
│  └─────────┘  └─────────┘  └─────────┘                  │
├─────────────────────────────────────────────────────────┤
│  장바구니                                                │
│  · 항목 목록 (이름, 옵션, 수량, 금액)                     │
│  · 총 금액                          [ 주문하기 ]          │
└─────────────────────────────────────────────────────────┘
```

### 5.4 UI 컴포넌트

#### 5.4.1 메뉴 카드 (Menu Card)

메뉴는 **가로 그리드(또는 flex wrap)** 로 나열한다. 카드당 하나의 메뉴(음료)를 표현한다.

| 영역 | 필드 | 설명 | 예시 |
|------|------|------|------|
| 이미지 | `imageUrl` | 메뉴 대표 이미지. 없으면 플레이스홀더 | 와이어프레임: X 표시 박스 |
| 이름 | `name` | 메뉴명 | `아메리카노(ICE)`, `아메리카노(HOT)`, `카페라떼` |
| 가격 | `basePrice` | 기본 가격(원), 천 단위 구분 표기 | `4,000원`, `5,000원` |
| 설명 | `description` | 짧은 소개 문구 | `간단한 설명...` |
| 옵션 | 체크박스 목록 | 메뉴별 선택 가능 옵션 | 아래 참고 |
| 버튼 | `담기` | 선택 옵션 반영 후 장바구니에 추가 | — |

**옵션 (초기 시드 기준)**

| 옵션명 | 추가 금액 | UI |
|--------|-----------|-----|
| 샷 추가 | +500원 | 체크박스, 미선택 시 0원 |
| 시럽 추가 | +0원 | 체크박스 |

- 옵션은 **복수 선택** 가능(0개 이상).
- `담기` 클릭 시점의 체크 상태만 반영. 이후 카드에서 옵션을 바꿔도 이미 담긴 항목은 자동 변경되지 않는다.
- 실제 메뉴별 옵션은 API/DB에서 내려받는 것을 원칙으로 한다.

**표시 조건**
- **품절** 또는 **판매 중지**: 카드 비활성화, `담기` disabled, 품절 표시 — 재고는 관리자 화면·API와 연동(6.4.1).
- 메뉴 목록 로딩 중: 스켈레톤 또는 로딩 표시.
- 메뉴 0건: 안내 문구 표시.

#### 5.4.2 장바구니 (Cart)

하단 고정 또는 스크롤 하단 영역에 **장바구니** 블록을 둔다.

| 요소 | 설명 |
|------|------|
| 제목 | `장바구니` |
| 항목 행 | 메뉴명 + 선택 옵션 요약, 수량, 해당 행 소계 금액 |
| 총 금액 | `총 금액` 라벨 + 모든 행 합계 |
| 주문하기 버튼 | 주문 API 호출 트리거 |

**항목 행 형식**

| 표시 항목 | 형식 예시 |
|-----------|-----------|
| 이름·옵션 | `아메리카노(ICE) (샷 추가)` — 옵션 없으면 이름만 |
| 수량 | `X 1`, `X 2` |
| 소계 | `4,500원`, `8,000원` |

```
행 단가 = 메뉴 기본 가격 + Σ(선택된 옵션 추가 금액)
행 소계 = 행 단가 × 수량
```

**장바구니 동작 (MVP)**

| 기능 | MVP 포함 | 비고 |
|------|----------|------|
| 담기로 추가 | ✅ | |
| 동일 메뉴+동일 옵션 합치기 | ✅ | 수량 +1 |
| 수량 증감 UI | ⚪ | 와이어프레임에 없음 — 2차 검토 |
| 항목 삭제 | ⚪ | 2차 검토 |
| 빈 장바구니 | ✅ | 항목 없음 안내, 총액 0원, 주문하기 비활성 |

### 5.5 기능 요구사항

#### 메뉴 목록 조회

| ID | 요구사항 |
|----|----------|
| F-01 | 앱 진입(주문하기 화면) 시 판매 가능 메뉴 목록을 서버에서 조회해 카드로 렌더링한다. |
| F-02 | 각 카드에 이름, 가격, 설명, 이미지(또는 플레이스홀더), 옵션 목록을 표시한다. |
| F-03 | 조회 실패 시 사용자에게 오류 메시지를 보여 주고 재시도 가능하게 한다. |

#### 장바구니 — 담기

| ID | 요구사항 |
|----|----------|
| F-10 | 사용자가 `담기`를 누르면 해당 카드의 선택 옵션과 함께 장바구니에 한 줄이 추가된다. |
| F-11 | **메뉴 ID + 동일 옵션 조합**이 이미 있으면 새 행을 만들지 않고 **수량만 1 증가**한다. |
| F-12 | 담기 직후 장바구니 목록과 **총 금액**이 즉시 갱신된다. |
| F-13 | 담기 성공 시 최소한의 피드백(예: 짧은 토스트, 장바구니 영역 하이라이트)을 제공한다(선택). |

#### 장바구니 — 금액

| ID | 요구사항 |
|----|----------|
| F-20 | 각 행의 소계와 화면 하단 **총 금액**은 클라이언트에서 실시간 계산한다. |
| F-21 | 금액 표기는 **원**, 천 단위 콤마(예: `12,500원`). |

#### 주문 제출

| ID | 요구사항 |
|----|----------|
| F-30 | `주문하기` 클릭 시 장바구니가 비어 있으면 동작하지 않는다(disabled + 안내). |
| F-31 | 장바구니에 1개 이상 항목이 있으면 주문 생성 API를 호출한다. |
| F-32 | 요청 본문: 메뉴 ID, 옵션 ID(또는 옵션명·추가금), 수량, 행별/총 금액 등 서버 스키마에 맞는 필드. |
| F-33 | 성공 시: 장바구니 초기화, 성공 메시지(예: `주문이 접수되었습니다`). |
| F-34 | 실패 시: 오류 메시지 표시, 장바구니 내용 유지. |
| F-35 | 제출 중 버튼 중복 클릭 방지(로딩/disabled). |

#### 네비게이션

| ID | 요구사항 |
|----|----------|
| F-40 | `관리자` 탭으로 관리자 화면 이동. |
| F-41 | 관리자 화면에서 `주문하기` 탭으로 복귀 가능. |

### 5.6 데이터 — 장바구니

```ts
type CartLine = {
  menuId: string;
  menuName: string;
  basePrice: number;
  selectedOptions: { optionId: string; name: string; extraPrice: number }[];
  quantity: number;
  lineTotal: number;
};

type CartState = {
  lines: CartLine[];
  totalAmount: number;
};
```

### 5.7 예외 및 엣지 케이스

| 상황 | 기대 동작 |
|------|-----------|
| 메뉴 로딩 실패 | 오류 메시지 + 재시도 |
| 담기 시 품절(서버 검증) | 알림, 장바구니 미반영 |
| 주문 중 네트워크 오류 | 오류 메시지, 장바구니 유지 |
| 동시에 같은 항목 여러 번 담기 | 수량 합산(F-11) |
| 옵션만 다른 동일 메뉴 | 별도 행으로 유지 |
| 주문 성공 후 | 장바구니 비움, 총액 0원 |

### 5.8 수용 기준

- [ ] 헤더에 `COZY`, `주문하기`(활성), `관리자` 탭이 보인다.
- [ ] 메뉴 카드에 이미지(또는 플레이스홀더), 이름, 가격, 설명, 옵션 체크박스, `담기`가 있다.
- [ ] 옵션 선택 후 `담기` 시 장바구니에 반영되고, 동일 메뉴·옵션이면 수량이 증가한다.
- [ ] 장바구니에 항목명·옵션·수량·행 소계가 표시되고 총 금액이 맞다.
- [ ] 빈 장바구니에서 `주문하기`는 비활성화된다.
- [ ] `주문하기` 성공 시 주문이 서버에 생성되고 장바구니가 비워진다.
- [ ] `관리자` 탭으로 화면 전환이 된다.

---

## 6. 관리자 화면

### 6.1 화면 개요

| 항목 | 내용 |
|------|------|
| 화면명 | 관리자 |
| URL (권장) | `/admin` |
| 역할 | 주문·재고 현황을 한눈에 보고, 재고를 조정하며, 주문 상태를 단계별로 진행한다 |
| 연관 화면 | 주문하기 — 상단 탭으로 전환 |

### 6.2 목적 및 사용자

**목적**
- 당일(또는 미완료) 주문 건수를 **상태별 요약**으로 보여 준다.
- 메뉴별 **재고 수량**을 조회·증감한다.
- 접수된 주문 목록을 보고 **다음 처리 단계**로 상태를 변경한다.

**사용자**
- 매장 **운영자(관리자)** — 로그인 없이 화면 접근

**범위 밖**
- 메뉴·옵션·가격 등 마스터 데이터 CRUD
- 사용자·권한·결제 관리
- 주문 취소·환불(추후 검토)
- 매출·통계 리포트

### 6.3 화면 구조 (와이어프레임 기준)

화면은 **상단 헤더**, **관리자 대시보드**, **재고 현황**, **주문 현황** 네 영역으로 구성한다.

```
┌─────────────────────────────────────────────────────────┐
│  COZY                    [ 주문하기 ]  [ 관리자 ]        │  ← 헤더 (관리자 활성)
├─────────────────────────────────────────────────────────┤
│  관리자 대시보드                                         │
│  총 주문 N / 주문 접수 N / 제조 중 N / 제조 완료 N       │
├─────────────────────────────────────────────────────────┤
│  재고 현황                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐               │
│  │ 메뉴명   │  │ 메뉴명   │  │ 메뉴명   │               │
│  │ N개      │  │ N개      │  │ N개      │               │
│  │ [-] [+]  │  │ [-] [+]  │  │ [-] [+]  │               │
│  └──────────┘  └──────────┘  └──────────┘               │
├─────────────────────────────────────────────────────────┤
│  주문 현황                                               │
│  │ 일시 | 주문 내역 | 금액          [ 상태 액션 ]       │
└─────────────────────────────────────────────────────────┘
```

### 6.4 UI 컴포넌트

#### 6.4.1 관리자 대시보드

| 요소 | 설명 |
|------|------|
| 섹션 제목 | `관리자 대시보드` |
| 요약 한 줄 | 네 가지 지표를 `/` 등 구분자로 나열 |

| 표시 라벨 | 의미 | 집계 규칙 |
|-----------|------|-----------|
| 총 주문 | 전체 주문 건수 | **취소되지 않은** 모든 주문 건수 |
| 주문 접수 | 접수 대기 | 상태 = `PENDING` |
| 제조 중 | 제조 진행 | 상태 = `IN_PREPARATION` |
| 제조 완료 | 완료 | 상태 = `COMPLETED` |

와이어프레임 예시: `총 주문 1 / 주문 접수 1 / 제조 중 0 / 제조 완료 0`

- 화면 진입·주문 상태 변경 후 refetch 시 요약 동기화.
- 신규 주문 반영: 관리자 화면 재진입·폴링·수동 새로고침(MVP: focus 시 refetch 권장).

#### 6.4.2 재고 현황

| 영역 | 설명 | 예시 |
|------|------|------|
| 메뉴명 | 재고 대상 메뉴 | `아메리카노 (ICE)`, `아메리카노 (HOT)`, `카페라떼` |
| 수량 | 현재 재고 | `10개` |
| `-` / `+` | 재고 1 감소 / 증가 | 0 미만 불가 |

- 증감은 **즉시 서버 반영**, 실패 시 이전 수량 유지 + 오류 안내.
- 재고 0 → 주문하기 품절·`담기` 비활성(5.4.1).
- 고객 주문으로 재고 차감 시 재조회 시 수량 반영.

#### 6.4.3 주문 현황

| 필드 | 표시 형식 | 예시 |
|------|-----------|------|
| 주문 일시 | `M월 D일 HH:mm` | `7월 31일 13:00` |
| 주문 내역 | 메뉴명 × 수량 | `아메리카노(ICE) x 1` |
| 주문 금액 | 원화, 천 단위 콤마 | `4,000원` |
| 액션 버튼 | 상태별 다음 단계 | 7절 참고 |

- 목록 **최신순** 정렬 권장.
- 옵션 포함 시: `아메리카노(ICE) (샷 추가) x 1`

**목록 노출 (MVP)**
- 기본: `PENDING`, `IN_PREPARATION` 표시.
- `COMPLETED`: 당일만 표시 또는 목록에서 숨기고 대시보드 카운트만 갱신(구현 시 선택).

### 6.5 기능 요구사항

#### 대시보드

| ID | 요구사항 |
|----|----------|
| A-01 | 화면 로드 시 네 가지 지표를 표시한다. |
| A-02 | 지표는 주문 상태 집계와 일치해야 한다. |
| A-03 | 주문 상태가 변경되면 지표가 갱신된다. |

#### 재고 관리

| ID | 요구사항 |
|----|----------|
| A-10 | 모든 판매 메뉴의 재고를 카드 형태로 조회한다. |
| A-11 | `+` 클릭 시 재고 +1, `-` 클릭 시 재고 -1(0 미만 불가). |
| A-12 | 변경은 서버에 저장되며, 실패 시 롤백·오류 표시. |
| A-13 | 연속 클릭·중복 요청 시 최종 수량이 서버와 일치하도록 처리. |

#### 주문 목록 및 상태 변경

| ID | 요구사항 |
|----|----------|
| A-20 | 주문 목록을 일시·내역·금액과 함께 표시한다. |
| A-21 | `PENDING` 주문에 `주문 접수` 버튼 → `IN_PREPARATION`으로 변경. |
| A-22 | `IN_PREPARATION` 주문에 `제조 완료` 버튼 → `COMPLETED`로 변경. |
| A-23 | 상태 변경 중 버튼 중복 클릭 방지. |
| A-24 | 상태 변경 실패 시 오류 메시지, 목록·대시보드는 변경 전 상태 유지. |
| A-25 | 주문 목록 조회 실패 시 오류 메시지 + 재시도. |

#### 네비게이션

| ID | 요구사항 |
|----|----------|
| A-30 | `주문하기` 탭으로 주문하기 화면 이동. |
| A-31 | 헤더는 4절 공통 컴포넌트 재사용. |

#### 주문하기 화면과의 연동

| ID | 요구사항 |
|----|----------|
| A-40 | `POST /api/orders` 성공 시 새 주문은 `PENDING`으로 생성. |
| A-41 | 주문 생성 시 항목 수량만큼 재고 차감(서버 트랜잭션). |
| A-42 | 재고 부족 시 주문 생성 실패 → 주문하기 오류(F-34). |

### 6.6 데이터

```ts
type OrderStatus = 'PENDING' | 'IN_PREPARATION' | 'COMPLETED';

type OrderSummary = {
  total: number;
  pending: number;
  inPreparation: number;
  completed: number;
};

type OrderListItem = {
  orderId: string;
  orderedAt: string;
  items: { menuName: string; optionsLabel?: string; quantity: number }[];
  totalAmount: number;
  status: OrderStatus;
};

type InventoryItem = {
  menuId: string;
  menuName: string;
  stock: number;
};
```

### 6.7 예외 및 엣지 케이스

| 상황 | 기대 동작 |
|------|-----------|
| 재고 0에서 `-` | 동작 없음 또는 버튼 disabled |
| 재고 API 실패 | 수량 원복, 오류 안내 |
| 이미 `COMPLETED`인 주문 | 상태 변경 버튼 없음 |
| 동시에 두 관리자가 같은 주문 처리 | 서버가 최종 상태 보장 |
| 주문 0건 | 대시보드 0, 빈 목록 안내 |

### 6.8 수용 기준

- [ ] 헤더에 `COZY`, `주문하기`, `관리자`(활성) 탭이 보인다.
- [ ] 대시보드 지표가 실제 주문 상태와 일치한다.
- [ ] 재고 `+` / `-`가 동작하고 0 미만이 되지 않는다.
- [ ] 재고 변경이 서버에 반영되고 주문하기 품절과 연동된다.
- [ ] 주문 현황에 일시·내역·금액이 표시된다.
- [ ] `PENDING` → `주문 접수` → `IN_PREPARATION`, `IN_PREPARATION` → `제조 완료` → `COMPLETED`.
- [ ] `주문하기` 탭으로 화면 전환이 된다.

---

## 7. 주문 상태 흐름 (화면 공통)

고객이 주문하기 화면에서 `주문하기`를 누르면 주문은 **`PENDING`** 으로 생성된다. 관리자가 단계별로 상태를 변경한다.

| 현재 상태 | 코드 | 버튼 라벨 | 다음 상태 |
|-----------|------|-----------|-----------|
| 주문 접수 대기 | `PENDING` | `주문 접수` | `IN_PREPARATION` |
| 제조 중 | `IN_PREPARATION` | `제조 완료` | `COMPLETED` |
| 제조 완료 | `COMPLETED` | (없음) | — |

```
PENDING ──[주문 접수]──► IN_PREPARATION ──[제조 완료]──► COMPLETED
```

주문 생성 시 서버는 **재고 차감·주문 저장**을 수행한다. 품절 시 4xx → 주문하기 F-34.

---

## 8. API 개요 (요약)

상세 스펙은 **12.4 API 설계** 참고. 프론트엔드 연동 시 아래 엔드포인트를 기준으로 한다.

| 동작 | API | 화면 |
|------|-----|------|
| 메뉴·옵션 목록 조회 | `GET /api/menus` | 주문하기 |
| 주문 생성 (+ 재고 차감) | `POST /api/orders` | 주문하기 |
| 주문 단건 조회 | `GET /api/orders/:orderId` | 공통 |
| 주문 목록·집계 | `GET /api/orders`, `GET /api/orders/summary` | 관리자 |
| 재고 조회·수정 | `GET /api/menus` (관리자), `PATCH /api/menus/:menuId/stock` | 관리자 |
| 주문 상태 변경 | `PATCH /api/orders/:orderId/status` | 관리자 |

---

## 9. UI/UX 가이드

| 항목 | 가이드 |
|------|--------|
| 레이아웃 | 데스크톱·태블릿 우선; 좁은 화면에서 메뉴·재고 카드는 스택 또는 가로 스크롤 |
| 활성 탭 | 현재 화면 탭을 명확히 구분 |
| 관리자 주문 행 | 상태 액션 버튼 우측 정렬 |
| 접근성 | 버튼·체크박스 레이블, 키보드 조작 권장 |
| 언어 | UI 문구 한국어 |

---

## 10. 초기 시드 데이터 (와이어프레임 예시)

**메뉴·가격**

| 메뉴명 | 기본 가격 |
|--------|-----------|
| 아메리카노(ICE) | 4,000원 |
| 아메리카노(HOT) | DB/API 값 |
| 카페라떼 | 5,000원 |

**재고**

| 메뉴 | 초기 재고 |
|------|-----------|
| 아메리카노 (ICE) | 10개 |
| 아메리카노 (HOT) | 10개 |
| 카페라떼 | 10개 |

---

## 12. 백엔드 PRD

프론트엔드(5~7절)와 연동하는 서버·DB 요구사항이다. 기술 스택은 2절(Node.js, Express, PostgreSQL)을 따른다.

### 12.1 목적

- 메뉴·옵션·재고·주문 데이터를 PostgreSQL에 영구 저장한다.
- 주문 생성 시 **재고를 트랜잭션으로 차감**하고, 관리자가 주문 상태를 변경할 수 있게 한다.
- REST API로 `ui` 프론트엔드와 통신한다.

### 12.2 데이터 모델

#### 12.2.1 엔티티 관계 (개요)

```
Menus 1 ── N MenuOptions N ── 1 Options
  │
  └── N OrderItems N ── 1 Orders
```

#### 12.2.2 Menus (메뉴)

커피 메뉴 마스터. 재고 수량은 **관리자 화면**에 노출하고, 주문·품절 판단에 사용한다.

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | UUID 또는 SERIAL | PK | 메뉴 ID |
| `name` | VARCHAR | O | 커피 이름 (예: `아메리카노(ICE)`) |
| `description` | TEXT | O | 설명 |
| `price` | INTEGER | O | 기본 가격(원) |
| `image_url` | VARCHAR | | 이미지 URL 또는 정적 경로 |
| `stock` | INTEGER | O | 재고 수량 (0 이상, 기본 0) |
| `is_active` | BOOLEAN | O | 판매 여부 (기본 true) |
| `created_at` | TIMESTAMPTZ | O | 생성 일시 |
| `updated_at` | TIMESTAMPTZ | O | 수정 일시 |

**비고**
- 주문하기 화면 API 응답에는 `name`, `description`, `price`, `image_url`, `options`, 품절 판단용 `stock`(또는 `is_sold_out`)을 포함한다.
- 재고 **숫자 표시**는 관리자 UI 책임이나, 품절·담기 제한을 위해 클라이언트가 `stock`을 받을 수 있다.

#### 12.2.3 Options (옵션)

메뉴에 붙는 추가 옵션(샷 추가, 시럽 추가 등).

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | UUID 또는 SERIAL | PK | 옵션 ID |
| `name` | VARCHAR | O | 옵션 이름 (예: `샷 추가`) |
| `extra_price` | INTEGER | O | 옵션 가격(원), 추가 없으면 0 |
| `created_at` | TIMESTAMPTZ | O | 생성 일시 |

#### 12.2.4 MenuOptions (메뉴–옵션 연결)

어떤 메뉴에 어떤 옵션을 선택할 수 있는지 연결한다.

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `menu_id` | FK → menus.id | O | 연결할 메뉴 |
| `option_id` | FK → options.id | O | 연결할 옵션 |
| (복합 PK) | | | `(menu_id, option_id)` |

#### 12.2.5 Orders (주문)

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | UUID 또는 SERIAL | PK | 주문 ID |
| `ordered_at` | TIMESTAMPTZ | O | 주문 일시 |
| `status` | VARCHAR | O | `PENDING` \| `IN_PREPARATION` \| `COMPLETED` (7절) |
| `total_amount` | INTEGER | O | 주문 총액(원) |
| `created_at` | TIMESTAMPTZ | O | 생성 일시 |
| `updated_at` | TIMESTAMPTZ | O | 수정 일시 |

**상태와 UI 라벨 (7절·프론트 연동)**

| DB `status` | 화면 라벨 | 관리자 액션 버튼 |
|-------------|-----------|------------------|
| `PENDING` | 주문 접수 | 제조 시작 → `IN_PREPARATION` |
| `IN_PREPARATION` | 제조 중 | 제조 완료 → `COMPLETED` |
| `COMPLETED` | 제조 완료 | (없음) |

#### 12.2.6 OrderItems (주문 내용 — 메뉴 행)

주문에 담긴 메뉴별 수량·금액. 옵션은 `order_item_options`에 저장한다.

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | UUID 또는 SERIAL | PK | 주문 항목 ID |
| `order_id` | FK → orders.id | O | 주문 ID |
| `menu_id` | FK → menus.id | O | 메뉴 ID |
| `menu_name` | VARCHAR | O | 주문 시점 메뉴명 스냅샷 |
| `quantity` | INTEGER | O | 수량 (1 이상) |
| `unit_price` | INTEGER | O | 행 단가(기본가+옵션 합) |
| `line_total` | INTEGER | O | 행 소계 (`unit_price × quantity`) |

#### 12.2.7 OrderItemOptions (주문 내용 — 옵션)

| 컬럼 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | UUID 또는 SERIAL | PK | |
| `order_item_id` | FK → order_items.id | O | 주문 항목 |
| `option_id` | FK → options.id | | 옵션 ID (삭제 대비 nullable) |
| `option_name` | VARCHAR | O | 주문 시점 옵션명 스냅샷 |
| `extra_price` | INTEGER | O | 주문 시점 옵션 추가금 |

**주문 내용에 포함할 정보 (요구사항 매핑)**

| 요구 항목 | 저장 위치 |
|-----------|-------------|
| 메뉴 | `order_items.menu_id`, `menu_name` |
| 수량 | `order_items.quantity` |
| 옵션 | `order_item_options` |
| 금액 | `order_items.line_total`, `orders.total_amount` |
| 주문 일시 | `orders.ordered_at` |

#### 12.2.8 개념 스키마 (SQL 예시)

```sql
-- 요약용 DDL 예시 (구현 시 마이그레이션으로 관리)
CREATE TABLE menus (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  price       INTEGER NOT NULL CHECK (price >= 0),
  image_url   VARCHAR(500),
  stock       INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE options (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(50) NOT NULL,
  extra_price INTEGER NOT NULL DEFAULT 0 CHECK (extra_price >= 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE menu_options (
  menu_id    INTEGER NOT NULL REFERENCES menus(id) ON DELETE CASCADE,
  option_id  INTEGER NOT NULL REFERENCES options(id) ON DELETE CASCADE,
  PRIMARY KEY (menu_id, option_id)
);

CREATE TABLE orders (
  id           SERIAL PRIMARY KEY,
  ordered_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status       VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  total_amount INTEGER NOT NULL CHECK (total_amount >= 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_id     INTEGER NOT NULL REFERENCES menus(id),
  menu_name   VARCHAR(100) NOT NULL,
  quantity    INTEGER NOT NULL CHECK (quantity > 0),
  unit_price  INTEGER NOT NULL CHECK (unit_price >= 0),
  line_total  INTEGER NOT NULL CHECK (line_total >= 0)
);

CREATE TABLE order_item_options (
  id             SERIAL PRIMARY KEY,
  order_item_id  INTEGER NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
  option_id      INTEGER REFERENCES options(id),
  option_name    VARCHAR(50) NOT NULL,
  extra_price    INTEGER NOT NULL DEFAULT 0
);
```

---

### 12.3 데이터 스키마 기준 사용자 흐름

프론트엔드 동작과 DB 읽기/쓰기 순서를 정리한다.

#### 흐름 1. 메뉴 조회 → 화면 표시

1. 클라이언트가 `GET /api/menus`를 호출한다.
2. 서버는 `menus`와 연결된 `options`(via `menu_options`)를 조회해 반환한다.
3. **주문하기** 화면: 이름, 설명, 가격, 이미지, 옵션 목록을 표시한다. `stock`으로 품절·담기 가능 여부를 판단한다.
4. **관리자** 화면: 동일 메뉴 데이터에서 **재고 수량(`stock`)** 을 재고 현황 카드에 표시한다.

#### 흐름 2. 메뉴 선택 → 장바구니 (클라이언트)

1. 사용자가 메뉴·옵션을 선택하고 **담기**를 누른다.
2. 이 단계에서는 DB에 쓰지 않고, 브라우저 **장바구니 상태**에만 적재한다(5절).
3. 서버 재고와의 정합성은 **주문 생성 API** 및 (선택) 담기 전 `stock` 검증으로 맞춘다.

#### 흐름 3. 주문하기 → Orders 저장 + 재고 차감

1. 장바구니에서 **주문하기** 클릭 시 `POST /api/orders`로 주문 본문을 전송한다.
2. 서버는 **트랜잭션** 내에서:
   - 메뉴별 주문 수량 ≤ `menus.stock` 검증
   - `orders` 1건 insert (`status = PENDING`, `ordered_at`, `total_amount`)
   - `order_items`, `order_item_options` insert (메뉴, 수량, 옵션, 금액 스냅샷)
   - `menus.stock` 차감
3. 실패 시 롤백 후 4xx/5xx와 오류 메시지 반환(재고 부족 등).

#### 흐름 4. 관리자 — 주문 현황·상태 변경

1. `GET /api/orders`(및 `GET /api/orders/summary`)로 주문 목록·대시보드 집계를 조회한다.
2. **주문 현황**에 주문 일시, 주문 내용(메뉴·수량·옵션), 금액을 표시한다.
3. 신규 주문의 기본 상태는 **`PENDING`(주문 접수)** 이다.
4. 관리자가 **제조 시작**(UI)을 누르면 `PATCH /api/orders/:id/status`로 `IN_PREPARATION`(제조 중)으로 변경한다.
5. **제조 완료**를 누르면 `COMPLETED`(제조 완료)로 변경한다.

```
[PENDING] ──제조 시작──► [IN_PREPARATION] ──제조 완료──► [COMPLETED]
```

#### 흐름 5. 관리자 — 재고 수동 조정

1. `PATCH /api/menus/:menuId/stock`으로 `stock`을 증감한다(0 미만 불가).
2. 이후 `GET /api/menus` 시 반영된 재고가 주문하기 품절·관리자 재고 현황에 반영된다.

---

### 12.4 API 설계

Base URL 예: `http://localhost:3000/api`  
응답 형식 권장: JSON `{ "data": ... }` / 오류 `{ "error": { "message": "..." } }`

#### 12.4.1 `GET /api/menus` — 메뉴·옵션 목록

**목적:** 주문하기 화면 진입 시 DB에서 커피 메뉴 목록을 불러와 표시한다.

**Query (선택)**

| 파라미터 | 설명 |
|----------|------|
| `include_stock` | `true`(기본): 재고 포함. 관리자·품절 판단용 |

**Response 200 (예시)**

```json
{
  "data": [
    {
      "id": 1,
      "name": "아메리카노(ICE)",
      "description": "시원하고 깔끔한 아이스 아메리카노",
      "price": 4000,
      "imageUrl": "/images/americano-ice.svg",
      "stock": 10,
      "isSoldOut": false,
      "options": [
        { "id": 1, "name": "샷 추가", "extraPrice": 500 },
        { "id": 2, "name": "시럽 추가", "extraPrice": 0 }
      ]
    }
  ]
}
```

**비고:** `isSoldOut = stock <= 0` 서버 계산 권장.

---

#### 12.4.2 `POST /api/orders` — 주문 생성 및 재고 수정

**목적:** 사용자가 **주문하기**를 누르면 주문 정보를 DB에 저장하고, 해당 메뉴의 **재고를 차감**한다.

**Request body**

```json
{
  "items": [
    {
      "menuId": 1,
      "quantity": 2,
      "optionIds": [1]
    },
    {
      "menuId": 3,
      "quantity": 1,
      "optionIds": []
    }
  ]
}
```

서버 처리:
1. 각 `menuId`의 현재 `price`, `options.extra_price`로 `unit_price`, `line_total` 계산
2. 메뉴별 `quantity` 합이 `stock` 이하인지 검증
3. `orders`, `order_items`, `order_item_options` 저장
4. `menus.stock` 감소

**Response 201**

```json
{
  "data": {
    "id": 42,
    "orderedAt": "2026-06-03T09:15:00.000Z",
    "status": "PENDING",
    "totalAmount": 12500,
    "items": [
      {
        "menuName": "아메리카노(ICE)",
        "quantity": 2,
        "options": [{ "name": "샷 추가", "extraPrice": 500 }],
        "lineTotal": 9000
      }
    ]
  }
}
```

**오류**

| HTTP | 상황 |
|------|------|
| 400 | 요청 본문 오류, 수량 0 이하 |
| 409 | 재고 부족 |
| 404 | 존재하지 않는 menuId / optionId |

---

#### 12.4.3 `GET /api/orders/:orderId` — 주문 단건 조회

**목적:** 주문 ID를 전달하면 해당 주문 정보(일시, 내용, 상태, 금액)를 반환한다.

**Response 200**

```json
{
  "data": {
    "id": 42,
    "orderedAt": "2026-06-03T09:15:00.000Z",
    "status": "PENDING",
    "totalAmount": 12500,
    "items": [
      {
        "menuName": "아메리카노(ICE) (샷 추가)",
        "quantity": 1,
        "lineTotal": 4500
      }
    ]
  }
}
```

**Response 404** — 주문 없음

---

#### 12.4.4 `GET /api/orders` — 주문 목록 (관리자)

**Query (선택)**

| 파라미터 | 설명 |
|----------|------|
| `status` | `PENDING`, `IN_PREPARATION`, `COMPLETED` 필터 |
| `limit`, `offset` | 페이지네이션 |

**Response 200** — 최신 `ordered_at` 순 배열

---

#### 12.4.5 `GET /api/orders/summary` — 대시보드 집계 (관리자)

**Response 200**

```json
{
  "data": {
    "total": 10,
    "pending": 2,
    "inPreparation": 1,
    "completed": 7
  }
}
```

---

#### 12.4.6 `PATCH /api/orders/:orderId/status` — 주문 상태 변경 (관리자)

**Request body**

```json
{
  "status": "IN_PREPARATION"
}
```

**규칙:** 허용 전이만 수용 — `PENDING` → `IN_PREPARATION` → `COMPLETED` (7절). 잘못된 전이는 400.

**Response 200** — 갱신된 주문 객체

---

#### 12.4.7 `PATCH /api/menus/:menuId/stock` — 재고 수정 (관리자)

**Request body (예시)**

```json
{
  "delta": 1
}
```

또는

```json
{
  "stock": 10
}
```

**규칙:** `stock`은 0 이상. `delta` 방식 시 결과가 0 미만이면 400.

**Response 200** — 갱신된 메뉴(`id`, `name`, `stock` 등)

---

### 12.5 비기능 요구사항

| 항목 | 요구사항 |
|------|----------|
| 트랜잭션 | `POST /api/orders`는 주문 저장과 재고 차감을 단일 트랜잭션으로 처리 |
| 동시성 | 동시 주문 시 재고 음수 방지 (`SELECT … FOR UPDATE` 또는 원자적 `UPDATE … WHERE stock >= ?`) |
| CORS | 프론트(`ui` dev 서버) Origin 허용 |
| 인증 | MVP 제외 (3절) |
| 시드 | `menus`, `options`, `menu_options` 초기 데이터 마이그레이션/시드 스크립트 제공 |

---

### 12.6 백엔드 수용 기준

- [ ] `GET /api/menus`로 메뉴·옵션·재고(또는 품절 플래그)를 조회할 수 있다.
- [ ] `POST /api/orders`로 주문 일시·내용(메뉴, 수량, 옵션, 금액)이 저장되고, 재고가 차감된다.
- [ ] 재고 부족 시 주문이 거절되고 DB가 롤백된다.
- [ ] `GET /api/orders/:orderId`로 단건 주문을 조회할 수 있다.
- [ ] 관리자용 주문 목록·집계·상태 변경·재고 PATCH API가 동작한다.
- [ ] 주문 생성 시 기본 상태는 `PENDING`이다.
- [ ] 상태는 `PENDING` → `IN_PREPARATION` → `COMPLETED`만 허용된다.

---

### 12.7 프론트엔드 연동 메모

| 프론트 (현재) | 백엔드 연동 시 |
|---------------|----------------|
| `localStorage` + mock | 위 API로 교체 |
| `src/api/menus.js` | `GET /api/menus` 호출 |
| `StoreContext.placeOrder` | `POST /api/orders` |
| `StoreContext.advanceOrderStatus` | `PATCH /api/orders/:id/status` |
| `StoreContext.adjustStock` | `PATCH /api/menus/:id/stock` |

---

## 13. 추후 검토

**주문하기**
- 장바구니 수량 +/-, 항목 삭제
- 주문 번호·예상 대기 시간 표시
- 메뉴 카테고리·검색·정렬

**관리자**
- 주문 취소·거절
- `COMPLETED` 목록 필터·기간 조회
- 자동 새로고침(폴링/WebSocket)
- 재고 일괄 수정·입고 기록
- 신규 주문 알림

**공통**
- 반응형 모바일 레이아웃 상세

**백엔드**
- 주문 취소·재고 복구 API
- 메뉴·옵션 CRUD 관리 API
- 페이지네이션·기간 필터
- API 인증·Rate limit
