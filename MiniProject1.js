const fs=require("fs");
const command=process.argv[2];//command like add,delete,list,read
const noteText=process.argv[3];//input of the user
if(command==="add"){
    const fileName=`./notes/${Date.now()}.txt`;
    fs.writeFile(fileName,noteText,(err,res)=>{
        if(err){
            console.log("Error",err);
            
        }
        else{
            console.log("Notes Saved!");
            
        }
    })
   
}
 if(command==="list"){
       const files= fs.readdirSync("./notes");
       console.log("Your notes:");
       files.forEach((file)=>{
        console.log(file);
        
       })
       
    }
    if(command==="read"){
        const fileNames=process.argv[3];

        fs.readFile(`./notes/${fileNames}`,"utf-8",(err,data)=>{
            if(err){
                console.log("Error reading note:",err);
                
                
            }
            else{
                console.log("Note Content:",data);
                
            }
        });
    }
    if(command==="delete"){
        const FileName3=process.argv[3];
        fs.unlink(`./notes/${FileName3}`,(err)=>{
           if(err){
            console.log("Error occured",err);
            
           }
           else{
            console.log("succesfully deleted");
            
           }
        })
    }
