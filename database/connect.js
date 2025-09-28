const  mongoose = require("mongoose");

function connectDB(){
mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log(`database connected successfully`); 
}).catch((err)=>{
    console.log(`error in database: ${err}`);
}); 
};
module.exports= connectDB;