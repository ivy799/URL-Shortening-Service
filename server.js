import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import shortenRoutes from "./routes/shorten.route.js";



// import env
dotenv.config()

// express client
const app = express();
const PORT = process.env.PORT || 5000;

// client config
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());


// routes
app.use("/shorten", shortenRoutes);

app.listen(PORT, () =>{
    console.log(`Server Running On Port http://localhost:${PORT}`);
})



