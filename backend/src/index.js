import dotenv from "dotenv"
import connectDB from "./config/database.js";
import app from "../src/App.js"

dotenv.config({
    path:'./.env'
});

const startServer = async () => {
    try {
        await connectDB();
        app.on("err", (error) =>{
            console.log("ERROR",error);
            throw error ;
            
            
        });

        app.listen(process.env.PORT || 8000, () =>{
            console.log(`server is running on PORT ${process.env.PORT }`);
            
        })



    } catch (error) {
        console.log("mongo db connection failed", error);
        
    }
}

startServer()