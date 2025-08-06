import mongoose from "mongoose";

const connectDB= async() =>{
try{
    mongoose.connection.on("connected",()=>console.log("database is connected successfully") )
    await mongoose.connect(`${process.env.MONGODB_URI}/bgRemove`)
}catch(error){
console.log(error)
}

}

export default connectDB;
