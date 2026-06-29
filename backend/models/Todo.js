import mongoose from "mongoose";

// To-Do 데이터 스키마 정의
// - title: 할 일 내용 (필수)
// - completed: 완료 여부 (기본값 false)
// - createdAt / updatedAt: 생성·수정 시각 (timestamps 옵션이 자동 생성)
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt 자동 관리
  }
);

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;
