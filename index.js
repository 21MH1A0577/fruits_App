const express=require('express');
const fs=require('fs');
const data=require('./db.json')
const data1=require('./usersdb.json')
const app=express();
app.use(express.json());
app.use(express.static('public'));

app.get('/',(req,res)=>{
  console.log('root');
  res.sendFile(__dirname+'/public'+'/f1.html')
})
app.get('/order',(req,res)=>{
  res.send(data);
})

app.post('/orders',(req,res)=>{
  const {usersId}=req.body;
  console.log(usersId);
  const usersData=data1;
  const foundUsers=usersData.find((i)=>i.id===usersId)
  if(foundUsers){
    return res.json({
      status:201,
      success:true,
      message:"orderplaced🎊"
    })
  }else{
    return res.json({
      status:404,
      success:false,
      message:"invalid☹️ please try another tym"
    })
  }
})

app.put('/orders/:id',(req,res)=>{
  const idQuan=parseInt(req.params.id);
  const {updatedQun}=req.body;
  const item=data.find(items => items.id===idQuan);
  if(!item){
    return res.status(404).json({
      success:false,
      message:"item not found"
    })
  }
  item.availableItems=updatedQun
  fs.writeFile('./db.json',JSON.stringify(data),(err)=>{
    if(err){
      return res.json({
        success:false,
        message:"faild to update the quantity"
      });
    }
    res.json({
      success:true,
      message:"updated",
      data:item
    })
  })
})
app.post('/order',(req,res)=>{
  const {img,name,availableItems,cost}=req.body;
  const newItemAdd={
    id:data.length+1,
    img,
    name,
    availableItems,
    cost
  }
  data.push(newItemAdd);
  fs.writeFile('./db.json',JSON.stringify(data),(err)=>{
    if(err){
      return res.json({
        message:"faild to add newItem",
        status:400,
        success:false
      })
    }else{
      res.json({
      success:true,
      message:"updated",
      status:201,
      data:newItemAdd
    })
    }
  })
})
app.listen(3000,()=>{
  console.log('listening port at 3000');
})