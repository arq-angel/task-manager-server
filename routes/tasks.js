const express = require("express");
const router = express.Router();
const Task = require("../models/Task.js");
const auth = require("../middleware/auth.js");

// Protect all routes below with auth middleware
router.use(auth);

// GET /api/tasks (list all)
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(tasks);
  } catch (err) {
    console.error("Get tasks error: ", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/tasks (create)
router.post("/", async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const task = await Task.create({
      user: req.user.id,
      title,
      description,
      priority,
      dueDate,
    });

    res.status(201).json(task);
  } catch (err) {
    console.error("Create task error: ", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// PATCH /api/tasks/:id (update)
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    console.error("Update task error: ", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE /api/tasks/:id (delete)
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete({ _id: id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("Delete task error: ", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
