import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

// [READ] 전체 할 일 조회 — GET /api/todos
// 최신순으로 정렬해서 반환
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "조회 중 오류가 발생했습니다.", error: err.message });
  }
});

// [CREATE] 할 일 등록 — POST /api/todos
// body: { title: "할 일 내용" }
router.post("/", async (req, res) => {
  try {
    const { title } = req.body;

    // 입력값 검증
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "할 일 내용을 입력해주세요." });
    }

    const newTodo = await Todo.create({ title });
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ message: "등록 중 오류가 발생했습니다.", error: err.message });
  }
});

// [UPDATE] 할 일 수정 — PUT /api/todos/:id
// body: { title?, completed? } — 보낸 값만 수정됨
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    // 보낸 필드만 골라서 업데이트 객체 구성
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (completed !== undefined) updateData.completed = completed;

    const updatedTodo = await Todo.findByIdAndUpdate(id, updateData, {
      new: true, // 수정 후의 문서를 반환
      runValidators: true,
    });

    if (!updatedTodo) {
      return res.status(404).json({ message: "해당 할 일을 찾을 수 없습니다." });
    }

    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ message: "수정 중 오류가 발생했습니다.", error: err.message });
  }
});

// [DELETE] 할 일 삭제 — DELETE /api/todos/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({ message: "해당 할 일을 찾을 수 없습니다." });
    }

    res.json({ message: "삭제되었습니다.", id });
  } catch (err) {
    res.status(500).json({ message: "삭제 중 오류가 발생했습니다.", error: err.message });
  }
});

export default router;
