const express= require('express')

const app = express();

app.use((req, res) => {
    res.send('connetions done ')
})

app.listen(5000,()=>{
    console.log('server connect')
})