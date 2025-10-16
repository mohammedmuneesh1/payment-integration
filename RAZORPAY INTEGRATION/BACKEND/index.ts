import express from 'express'
import mongoose from 'mongoose';
import{router as  payment} from './payment/router';
import cors from 'cors';




const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/payment',payment);



mongoose.connect('mongodb://127.0.0.1:27017/razorpay').then(()=>{
    console.log('database connected');
}).catch((err)=>{
    console.log(err);
})


console.log('port',port)




app.listen(port,()=>{
    console.log(`your server is running at ${port}`);
});

