const express = require("express")

const dotenv = require("dotenv")
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());


app.get("/" , (req,res)=>{
    res.send("Backend is working and MERN STACK");
})



app.listen(process.env.PORT, ()=>{
    console.log(`Server is up and running on ${process.env.PORT}`);
    
})



