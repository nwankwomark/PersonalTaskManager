const {
  createTask,
  getAllTask,
  editTask,
  deleteTask,
  eachTask,
} = require("../controller/taskController");

const express = require("express");

const router = express.Router();

router.post("/create", createTask);
router.get("/", getAllTask);
router.patch("/edit/:id", editTask);
router.delete("/delete/:id", deleteTask);
router.get("/each/:id", eachTask);
module.exports = router;
