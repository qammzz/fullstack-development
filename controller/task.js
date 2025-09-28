const TaskModel= require("../models/task");
const CreateTask= async (req, res) => {
    const task = await TaskModel({
        TaskToBeDone: req.body.TaskToBeDone,
    });
    await task.save();
    res.status(201) .json({task});
}
const GetTask= async (req,res)=>{
    const tasks= await TaskModel.find({});
    res.status(200).json({tasks});
    }
const GetTasks= async (req,res)=>{
    const id = req.params.id;
    const task= await TaskModel.findById(id);
    res.status(200).json({task});
    }
const DeleteTask=async (req,res)=>{
    const id = req.params.id;
    const task= await TaskModel.findByIdAndDelete(id);
    res.status(200).json({task});
 

}
const EditTask= async (req,res)=>{
    const id= req.params.id;
    const body=req.body;
    const task= await TaskModel.findByIdAndUpdate(id, body,{
        new: true
    });
    res.status(200).json({task});
}

module.exports={CreateTask, GetTask, GetTasks, DeleteTask, EditTask}