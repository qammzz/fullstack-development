const express= require("express");
const router= express.Router();
const { CreateTask, GetTask, GetTasks, DeleteTask, EditTask } = require("../controller/task");

router.post("/create",CreateTask );
router.get("/tasks", GetTask);

router.get("/tasks/:id", GetTasks);


router.delete("/tasks/:id",DeleteTask );
router.patch("/tasks/:id",EditTask );

module.exports= router;
