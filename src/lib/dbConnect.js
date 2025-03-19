import mongoose from "mongoose";



async function dbConnect() {
    try {
        const db= await mongoose.connect(process.env.DATABASE_URL)
        .then(()=> console.log("Database connected successfully!"))
        .catch((err) => console.log(err))


    } catch (error) {
        console.log("database connection error : ",error );
    }
}



export default dbConnect;