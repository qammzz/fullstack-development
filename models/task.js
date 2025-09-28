const mongoose= require("mongoose");
const taskSchema= new mongoose.Schema({
    TaskToBeDone:{
        type: String,
         required: [true, "please fill out this field"],
    },

});
const taskModel = mongoose.model("task" , taskSchema);

module.exports=taskModel;