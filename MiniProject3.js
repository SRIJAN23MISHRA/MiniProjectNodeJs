const express=require("express");
const app=express();
const fs=require("fs");
const port=8000;
const data=require("./MOCK_DATA (1).json")
app.use(express.urlencoded({extended:false}));
app.get("/api/students",(req,res)=>{
return res.send(data);
})
app.get("/api/students/:id",(req,res)=>{
    const id=Number(req.params.id);
    const userId=data.find((student)=>{
        return student.id===id;
    }
    
)
return res.send(userId); 
})
app.post("/api/students",(req,res)=>{
 const body=req.body;
 console.log(body);
 
 data.push({...body,id:data.length+1});
 
fs.writeFile("./MOCK_DATA (1).json",JSON.stringify(data),(err,data)=>{
return res.send(data);
})
  
})
app.delete("/api/students/:id",(req,res)=>{
    const userInfo=Number(req.params.id);
    const removedInfo=data.filter((idx)=>{
        return idx.id!==userInfo;
    })

  fs.writeFile("./MOCK_DATA (1).json",JSON.stringify(removedInfo),(err,data)=>{
    return res.send(removedInfo);
  })
})

app.listen(port,()=>{
    console.log("server created");
    
})