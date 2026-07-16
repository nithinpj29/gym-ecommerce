import {loadStripe} from "@stripe/stripe-js";
import axios from "axios";

const stripePromise=loadStripe(
"pk_test_51TomjrF8kjUvwv8FJzqVr7eEQ1r1hymINox7ihs8RsojQdVkIlE6TlvfiQSarmTwWNAXDK860o9TMtiGHSw97jA600yw6Gxc9e"
);




export const buyNow=async(product)=>{

const stripe=await stripePromise;

const response=await axios.post(

"http://localhost:5000/api/payment/buy-now",

{

product

}

);

/*const result = await stripe.redirectToCheckout({
  sessionId: response.data.id,
});*/

window.location.href = response.data.url;

}