const express=require('express');
const app=express();
app.use(express.json());
let students=[{id:1,name:"shiny"},{id:2,name:"joel"}];
app.get('/students',(req,res)=>{
    res.json(students);
})
app.post('/students',(req,res)=>{
    students.push(req.body);
    res.json({msg:"added"});
});
app.put('/students/:id',(req,res)=>{
    students=students.map(s=>
        s.id==req.params.id
        ?{...s,name:req.body.name}
        :s
    );
    res.json({msg:"updated"});
});
app.delete('/students/:id',(req,res)=>{
    students=students.filter(s=>s.id!= req.params.id);
    res.json({msg:"deleted"});
});
app.listen(3000,()=>{
    console.log("running on 3000");
})