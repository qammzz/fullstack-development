const express = require ("express");
const app = express();
const port = process.env.PORT||5000;
const dotenv = require ("dotenv");
dotenv.config();
const mongoose= require ("mongoose");
const connectDB = require ("./database/connect");

const taskrouter= require("./routes/task");
connectDB();




app.use(express.json());
app.use("/",taskrouter);




app.listen(port, ()=>{
    console.log(`app is up and listening on port ${port}`);
}); 