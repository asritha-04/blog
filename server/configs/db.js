const mongoose=require("mongoose")

const connectDB=async()=>{
    try{
        mongoose.connection.on('connected',()=>console.log("database connnected"))
        await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`)
    }
    catch(error)
    {
        console.log(error);
    }
}

module.exports={connectDB}