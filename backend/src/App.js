import express from "express";


const app = express(); // creates an express app
app.use(express.json())

import router from "./routes/users.route.js";

app.use("/api/v1/user", router)


export default app;