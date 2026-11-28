require('dotenv').config({path:'.env'})
const cors = require('cors')
const express= require('express')
const fileUp = require('express-fileupload')
const path = require('path')
const app = express()

app.use(cors({
    origin:"http://localhost:3000",
    credentials: true
}))
app.use(express.json())
app.use(fileUp())
app.use('/uploads',express.static(path.join(__dirname,'./uploads')))




//---------------------------------------------------------globla api---------------------------------------------------------------------\\

const auth = require('./routes/auth')
app.use('/api/auth',auth)
const profile = require('./routes/profile')
app.use('/api/profile',profile)

//---------------------------------------------------------staff api---------------------------------------------------------------------\\
//---------------------------------------------------------eva api---------------------------------------------------------------------\\
//---------------------------------------------------------commit api---------------------------------------------------------------------\\

app.use((req,res)=> res.status(404).json({message:"Route Not Found"}))
app.listen(3001,()=>{

    console.log("Server Running On Port 3001");
    

})