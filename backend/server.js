import expree from 'express';
const app=expree()

const PORT=5000;
app.get('/',(req,res)=>{
    res.send("Server Connected Sucessfully");
})

app.listen(PORT,()=>{
        console.log(`http://localhost:${PORT}`)
    })