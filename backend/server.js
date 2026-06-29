import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import todoRoutes from "./routes/todos.js";

// .env 파일의 환경변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ===== 미들웨어 =====
app.use(cors());            // 프론트엔드(다른 포트)에서의 요청 허용
app.use(express.json());    // JSON 요청 본문 파싱

// ===== 라우트 연결 =====
// /api/todos 로 들어오는 요청은 todoRoutes가 처리
app.use("/api/todos", todoRoutes);

// 서버 상태 확인용 기본 경로
app.get("/", (req, res) => {
  res.send("To-Do API 서버가 실행 중입니다.");
});

// ===== DB 연결 후 서버 시작 =====
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB 연결 성공");
    app.listen(PORT, () => {
      console.log(`🚀 서버 실행 중: http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB 연결 실패:", err.message);
  });
