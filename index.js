let express=require("express");
let mongoose = require("mongoose");
const enquiryRoute = require("./routes/enquiryRoutes");
require("dotenv").config();

//connect to MongoDB

let app=express();

app.use(express.json());
app.use("/web/api", enquiryRoute);

// app.get("/web/api/enquiry-view",async(req ,res)=>{
//     res.send("VIEW API SUCCESS");
//     console.log("working");
// });

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDB");
});
    app.listen(process.env.PORT,()=>{
        console.log("Server is running on port "+ process.env.PORT);
    });
