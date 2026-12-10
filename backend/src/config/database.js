import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/miapp");
       
        console.log("DB is connected");
    } catch (error) {
        console.log(error);
    }
};

export default conectarDB;