# To-Do 앱 (MERN 스택)

MongoDB + Express + React + Node.js 로 만든 할 일 관리 앱입니다.
할 일 등록 / 조회 / 수정 / 삭제 / 완료 토글이 가능합니다.

## 폴더 구조

```
todo-app/
├── backend/                  # Express + MongoDB 서버
│   ├── models/Todo.js        # 데이터 스키마
│   ├── routes/todos.js       # CRUD REST API
│   ├── server.js             # 서버 진입점
│   └── .env.example          # 환경변수 예시
└── frontend/                 # React (Vite)
    └── src/
        ├── api/todoApi.js    # 백엔드 API 통신
        ├── components/
        │   ├── TodoForm.jsx  # 입력 폼
        │   ├── TodoList.jsx  # 목록
        │   └── TodoItem.jsx  # 개별 항목
        └── App.jsx           # 메인 (상태관리 + 연동)
```

---

## 사전 준비

### 1. Node.js 설치
https://nodejs.org 에서 LTS 버전 설치 → 터미널에서 확인:
```bash
node -v
```

### 2. MongoDB Atlas 준비 (클라우드 무료 DB)
1. https://www.mongodb.com/atlas 가입
2. 무료 클러스터(Free / M0) 생성
3. `Database Access`에서 DB 사용자(아이디/비밀번호) 생성
4. `Network Access`에서 `0.0.0.0/0` 추가 (어디서나 접속 허용)
5. `Connect → Drivers`에서 연결 문자열(`mongodb+srv://...`) 복사

---

## 실행 방법

### ① 백엔드 실행
```bash
cd backend
npm install                       # 패키지 설치 (최초 1회)
cp .env.example .env              # .env 파일 생성 (Windows는 copy 사용)
# .env 파일을 열어 MONGODB_URI에 Atlas 연결 문자열 붙여넣기
npm run dev                       # 서버 시작 (http://localhost:4000)
```
콘솔에 `✅ MongoDB 연결 성공` 이 뜨면 정상입니다.

### ② 프론트엔드 실행 (새 터미널)
```bash
cd frontend
npm install                       # 패키지 설치 (최초 1회)
cp .env.example .env              # .env 파일 생성
npm run dev                       # http://localhost:5173
```
브라우저에서 http://localhost:5173 접속.

> ⚠️ 백엔드와 프론트엔드를 **각각 다른 터미널에서 동시에** 실행해야 합니다.

---

## API 명세

| 기능 | 메서드 | 경로 | 요청 본문 |
|------|--------|------|-----------|
| 전체 조회 | GET | `/api/todos` | - |
| 등록 | POST | `/api/todos` | `{ "title": "할 일" }` |
| 수정 | PUT | `/api/todos/:id` | `{ "title": "...", "completed": true }` |
| 삭제 | DELETE | `/api/todos/:id` | - |

---

## 데이터 스키마

| 필드 | 타입 | 설명 |
|------|------|------|
| `_id` | ObjectId | 고유 ID (자동 생성) |
| `title` | String | 할 일 내용 (필수) |
| `completed` | Boolean | 완료 여부 (기본 false) |
| `createdAt` | Date | 생성 시각 (자동) |
| `updatedAt` | Date | 수정 시각 (자동) |

---

## 동작 흐름 (요청 → 응답)

```
사용자 → React UI → axios 요청 → Express API → Mongoose → MongoDB
                                                              ↓
사용자 ← React 렌더링 ← 응답(JSON) ← Express ← 조회/저장 결과 ←
```
