import { Request, Response } from "express";
import razorpayInstance from "../utils/razorPayInstance";
import { randomUUID } from 'crypto';
import verifyRazorPaymentFn from "./service/verifyRazorPaymentFn";
import PaymentModel from "./models/payment.schema";
// receipt: 'e482777a-f4ec-4227-86fc-0c3f4fc131c3'



export async function createRazorPayOrder(req:Request,res:Response){
    try {
        const { amount, currency } = req.body;
       const options = {
      amount: amount * 100, // amount in paise
      currency: currency || "INR",
        receipt: randomUUID(), //- A **unique identifier for your order** in your own system, - Think of it as an **internal order ID** or **invoice number** for bookkeeping.
    };

      
      const order = await razorpayInstance.orders.create(options);
      // console.log('order',order)
      return res.status(200).json(order)

    
    } catch (error) {
          console.error(error instanceof Error ? error.message:error);
           return res.status(500).json({message:'internal server error'})   
    }
}


// order {
//   amount: 50000,
//   amount_due: 50000,
//   amount_paid: 0,
//   attempts: 0,
//   created_at: 1760295625,
//   currency: 'INR',
//   entity: 'order',
//   id: 'sdfadfasdfsdf',
//   notes: [],
//   offer_id: null,
//   receipt: 'ee99414d-8a48-4640-a4e5-645c5c7a31a5',
//   status: 'created'
// }




//------------------------- VERIFY THE RAZORPAY PAYMENT -------------------------
// SO ONCE A PAYMENT SUCCESS, RAZORPAY(THEIR SIDE) WILL GIVE A SIGNATURE WITH COMBINED (OUR SECRET KEY + order_id + "|" + payment_id )hey generate a HMAC SHA256  --- 
//  signature over razorpay_signature = HMAC_SHA256(key = YOUR_KEY_SECRET, message = order_id + "|" + payment_id)
//So yes — they “combine” your secret with the order/payment ID using HMAC-SHA256, but technically it’s a hash-based message authentication code, not just a string concatenation.

//The frontend only receives
//{
//   "razorpay_payment_id": "...",
//   "razorpay_order_id": "...",
//   "razorpay_signature": "..."
// }


export async function verifyRazorPayPayment(req:Request,res:Response){
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
     const isValid = verifyRazorPaymentFn(razorpay_order_id, razorpay_payment_id, razorpay_signature);



    if (isValid) {
      //now fetching the payment data 
        const payment = await razorpayInstance.payments.fetch(razorpay_payment_id);
        // console.log('the payment details',payment);
//         the payment details {
//   id: 'pay_RSgSctWyCioDUo',
//   entity: 'payment',
//   amount: 50000,
//   currency: 'INR',
//   status: 'captured',
//   order_id: 'order_RSgSR5uHp59r2o',
//   invoice_id: null,
//   international: false,
//   method: 'upi',
//   amount_refunded: 0,
//   refund_status: null,
//   captured: true,
//   description: 'Test Transaction',
//   card_id: null,
//   bank: null,
//   wallet: null,
//   vpa: 'success@razorpay',
//   email: 'testuser@gmail.com',
//   contact: '+91968545120232',
//   notes: [],
//   fee: 1180, // ITS IN THE PAISE NOT RUPEE CONVERT TO FEE
//   tax: 180,  // ITS IN THE PAISE NOT RUPEE CONVERT TO FEE
//   error_code: null,
//   error_description: null,
//   error_source: null,
//   error_step: null,
//   error_reason: null,
//     upi_transaction_id: '958D1C091BC4DF70F1241A2D53D64F32'
//   },
//   created_at: 1760298793,
//   upi: { vpa: 'success@razorpay', flow: 'intent' }
// }
        await PaymentModel.create({
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        });

    res.status(200).json({
        success:true,
        response:'Payment verified successfully'
    });
  } else {
    res.status(400).json({
        success:false,
        response:'Payment verification failed',
    })
  }


    }
    catch(error){
        console.error('error',error instanceof Error ? error.message:error);
    }
}





// {
//     "razorpay_payment_id": "pay_RSg7pa2zTC9lj2",
//     "razorpay_order_id": "order_RSg6ldkW0g8z4U",
//     "razorpay_signature": "7ee3ddad2c75ac8d6cd6b834643702126ac325ec4171fbd6b311feaa3a7f9682"
// }











//THE CONSOLE.LOG OF ORDER
// order {
//   amount: 500000,
//   amount_due: 500000,
//   amount_paid: 0,
//   attempts: 0,
//   created_at: 1760275156,
//   currency: 'INR',
//   entity: 'order',
//   id: 'order_RSZkUC9T1Kl3oW',
//   notes: [],
//   offer_id: null,
//   receipt: 'POOR',
//   status: 'created'
// }