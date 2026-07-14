const fs=require("fs");
const http=require("http");
const url=require("url");
const server=http.createServer((req,res)=>{
    const result=url.parse(req.url,true);
    console.log(result);
    
  switch(result.pathname){
  case "/todos":if(req.method=="GET"){
    (fs.readFile("./todos.json","utf-8",(err,data)=>{
        if(err){
            console.log("Error found:",err);
        }
   
       else{
        const todos=JSON.parse(data);//convert text to array
        if(result.query.done!==undefined){
         const filtered=todos.filter((t)=>t.done.toString()===result.query.done);
         return res.end(JSON.stringify(filtered));//stringify converts array to text as res return a text only
        }
        else{
            return res.end(data);
        }
       }
           
        
    }));
  }
else if(req.method=="POST"){
   let body='';
   req.on('data',(chunk)=>{
    body+=chunk;
   
   
   });
   req.on('end',()=>{
     const newTodo=JSON.parse(body);
      fs.readFile("./todos.json","utf-8",(err,data)=>{
      if(err){
        console.log(err);
        
      }
      else{
        const todos = JSON.parse(data);
        newTodo.id = todos.length + 1;//this add a property in newTodo={ task: "Test todo", done: false, id: 3 }
        todos.push(newTodo);

        console.log(todos);
        
      }
    })
    console.log(body);
    res.end("Todo received");
    
   })
    
  }
  break;
  
  console.log(result.query);

 
   default:res.end("404 NOT FOUND");
  }
})
server.listen(8000,()=>{
    console.log("Server Created");
    
})