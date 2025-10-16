import express from 'express'
import { createRazorPayOrder, verifyRazorPayPayment } from './controller';


export const router = express.Router();

router.route('/').get((req,res)=>{
    res.send('payment')
});


router.route('/razor-pay/verify').post(verifyRazorPayPayment)
router.route('/razor-pay/order').post(createRazorPayOrder)
