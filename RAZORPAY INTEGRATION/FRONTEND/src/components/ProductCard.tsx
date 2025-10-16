import axios from "axios";
import loadRazorpayScript from "../utils/LoadRazorPayScript";

 const ProductCard = () => {



    const handlePaymentFn =async (amount:number)=>{
          const res = await loadRazorpayScript();
          if (!res) {
              alert("Razorpay SDK failed to load");
              return;
            }  
            
            const { data: order } = await axios.post(`${import.meta.env.VITE_BACKEND_HOST_URL}/api/payment/razor-pay/order`, { amount });
            console.log('order',order); //the amount will be in paise, therrefore 500 rupee will be 50000   paise
              // 3️⃣ Configure Razorpay options

 //eslint-disable-next-line
  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID, // your Key ID (public)
    amount: order.amount,       // in paise
    currency: order.currency,
    name: "My Shop",
    description: "Test Transaction",
    order_id: order.id,         // from backend
    handler: async function
    //eslint-disable-next-line
    (response: any) {
      // 4️⃣ On payment success → verify on backend
      try {
        console.log('response after successful payment',response);
        console.log(`${import.meta.env.VITE_BACKEND_HOST_URL}/api/payment/razor-pay/verify`);

        //eslint-disable-next-line
        const verifyRes = await axios.post(`${import.meta.env.VITE_BACKEND_HOST_URL}/api/payment/razor-pay/verify`,
            {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
            },{
                headers:{
                    "Content-Type":"application/json"
                }
            }
            );
            console.log('verifyRes',verifyRes);
            console.log(`${import.meta.env.VITE_BACKEND_HOST_URL}/api/payment/razor-pay/verify`);

            if(verifyRes && verifyRes?.data?.success){
                alert("Payment Successful!");
            }
            else{
                alert("Payment has been failed!");
            }
      } catch (error) {
          console.error(error instanceof Error? error?.message :error);
         alert("Payment verification failed");
      }
    },

    // prefill: {
    //   name: "John Doe",
    //   email: "john@example.com",
    //   contact: "9999999999",
    // },
    theme: {
      color: "#61dafb",
    },
    modal: {
      ondismiss: function () {
        console.log("Checkout closed by user");
      },
    },
  };


  // 5️⃣ Open Razorpay Checkout
  //eslint-disable-next-line
  const rzp = new (window as any).Razorpay(options);
  rzp.open();

//     // Optional: handle payment failure event
//   rzp.on("payment.failed", function (response: any) {
//     console.log("Payment failed", response.error);
//     alert("Payment failed: " + response.error.description);
//   });
// }


    }







  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg ring-4 ring-red-500 ring-opacity-40 max-w-sm">
    <div className="relative">
        <img className="w-full" src="https://images.unsplash.com/photo-1523275335684-37898b6baf30" alt="Product Image"/>
        <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 m-2 rounded-md text-sm font-medium">SALE
        </div>
    </div>
    <div className="p-4">
        <h3 className="text-lg font-medium mb-2">Product Title</h3>
        <p className="text-gray-600 text-sm mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vitae ante
            vel eros fermentum faucibus sit amet euismod lorem.</p>
        <div className="flex items-center justify-between">
            <span className="font-bold text-lg">₹500</span>
            <button
            onClick={()=>handlePaymentFn(500)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded cursor-pointer">
                Buy Now
            </button>
        </div>
    </div>
</div>
  )
}
export default ProductCard;