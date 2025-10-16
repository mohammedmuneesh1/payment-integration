import crypto from 'crypto';



function verifyRazorPaymentFn(orderId: string, paymentId: string, signature: string) {
  const body = orderId + "|" + paymentId;  // concat order_id + payment_id
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body.toString())
    .digest("hex");

  return expectedSignature === signature;
}
export default verifyRazorPaymentFn;