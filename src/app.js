const express= require('express')
const connectionDB =require('./config/database')
const cookieParser = require('cookie-parser');
const authRouts = require('./routs/auth');
const profileRouts = require('./routs/profile');
const requestRouts = require('./routs/request');
const userRouter = require('./routs/user');
const cors = require('cors')

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.json())
app.use(cookieParser());

app.use('/', authRouts)
app.use('/', profileRouts)
app.use('/', requestRouts)
app.use('/', userRouter)
// app.get('/user', async(req,res) => {
//     try{
//         const user = await User.find({email: req.body.email})
//         console.log(user)
//         if(user.lenght ===0){
//             res.send('no data avalible')
//         }else{
//             res.send(user)
//         }
       
      
//     }catch{
//         res.send(400).send('user feed data fail')
//     }
// })

// app.get('/feed', async(req,res) => {
//     // const users = new User(req.body)
//     try{
//         const users = await User.find({});
//         res.send(users)
//     }catch(err){
//         res.send(400).send('user feed data fail')
//     }
// })


// app.patch('/user/:_id', async(req,res) => {
//     const userId = req?.params?._id;
//     const data = req.body;

//     try {
//         const Alow_User = ['firstName',"lastName","age", 'photoUrl', 'Skills', 'about' ,'gender']
//         const invalidFields = Object.keys(data).filter(
//   key => !Alow_User.includes(key)
// );
        
//         if (invalidFields.length > 0) {
//             return res.status(400).send(`Invalid fields: ${invalidFields.join(', ')}`) ;
// }

//         const userData = await User.findByIdAndUpdate(userId, data,{
//             returnDocument: 'after',
//             runValidators: true
//         })

//         res.send(userData);

//     }catch(err){
//         res.status(400).send(`Update fail ${err.message}`)
//     }
// })

// app.get('/profile', userAuth, async(req,res) => {
//     try{
//         res.send(req.userDetails)

//     }catch(err){
//         res.status(400).send(`Update fail ${err.message}`)
//     }
// })

// app.get('/profile', userAuth, async(req,res) => {
//     try{
//         res.send(req.userDetails)

//     }catch(err){
//         res.status(400).send(`Update fail ${err.message}`)
//     }
// })




connectionDB().then(() => {
    app.listen(5000,()=>{
        console.log('connect server')
    })
}).catch((err) => console.error('db not connect'))

