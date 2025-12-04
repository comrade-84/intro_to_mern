import mongoose from "mongoose" //via npm instalation

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}`)
        console.log(`conection to the database was a success \n ${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.log("mongodb connection failed", error);
        process.exit(1)
        
        
    }
}

export default connectDB ;