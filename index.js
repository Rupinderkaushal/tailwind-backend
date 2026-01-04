require('dotenv').config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const app = express();
const PORT = process.env.PORT;
const BASEURL = process.env.BASE_URL;

app.use(cors());

app.get("/getMovies",async(req,res)=>{
    try {
        const response = await axios.get(`${BASEURL}&action=get_vod_streams`);
        res.send({success:true,data:response?.data})
    } catch (error) {
        console.log('error--',error)
        res.send({success:false,error:error})
    }
})
app.get("/getMoviesCat",async(req,res)=>{
    try {
        const response = await axios.get(`${BASEURL}&action=get_vod_categories`);
        res.send({success:true,data:response?.data})
    } catch (error) {
        console.log('error--',error)
        res.send({success:false,error:error})
    }
})

app.get("/getBanners",async(req,res)=>{
    try {
          const response = await axios.get(`${BASEURL}&action=get_vod_streams`);
          const moviesIds = response?.data?.slice(0,30).filter((val)=> val?.stream_id !== null).map((val)=>val?.stream_id)
        const results=[];
        for(const id of moviesIds){
            const response = await axios.get(`${BASEURL}&action=get_vod_info&vod_id=${id}`);
            if(response?.data?.info?.backdrop){
            results.push(response?.data)}
        }
        res.json({
            success:true,
            data:results.slice(0,10)
        })
    } catch (error) {
        console.log("error--",error);
        res.json({
            success:false,
            error:error
        })
    }
})
app.get("/",(req,res)=>{
    try {
        req.send("API is working")
    } catch (error) {
        console.log("error",error)
    }
})
app.listen(PORT,()=>{console.log(`server is running at ${PORT}`)})