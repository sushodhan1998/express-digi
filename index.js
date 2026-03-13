import express from "express";
import 'dotenv/config';

const app = express();
const port = process.env.PORT ||3000;

app.use(express.json());

let teaData = [];
let nextId = 1;

app.post('/teas', (req,res) => {
    const {name,price} = req.body;

    const newTea = {
        id: nextId++,
        name,
        price
    }
    teaData.push(newTea);
    res.status(201).send(newTea);

})  

app.get('/teas',(req,res) => {
    res.status(200).send(teaData);
})

app.get('/teas/:id',(req,res) => {
   const tea = teaData.find(t => t.id === parseInt(req.params.id));
   if(!tea)
    return res.status(404).send("not found");
   else 
    return res.status(200).send(tea);
})

app.put('/teas/:id', (req,res) => {
     const tea = teaData.find(t => t.id === parseInt(req.params.id));
     if(!tea)
    return res.status(404).send("not found");
   else 
   {
    const {name,price} = req.body;
    tea.name = name;
    tea.price = price;
     return res.status(201).send(tea);
   }
})

app.delete('/teas/:id', (req,res) => {
    const teaIndex = teaData.findIndex(t => t.id === parseInt(req.params.id));  
    if(teaIndex === -1)
    return res.status(404).send("not found");
    teaData.splice(teaIndex, 1);
    return res.status(204).send();

});
app.listen(port, ()=> {
    console.log(`server is running at the port:${port}....`);
    
})