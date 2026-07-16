
import Stripe from 'stripe';
import dotenv from 'dotenv';


dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const buyNow = async (req, res) => {

    const { product } = req.body;
    console.log("product",product)

    /*const session = await stripe.checkout.sessions.create({
  payment_method_types: ["card"],
  mode: "payment",
  line_items: [
    {
      price_data: {
        currency: "inr",
        product_data: {
          name: product.name,
        },
        unit_amount: product.price * 100,
      },
      quantity: 1,
    },
  ],
  success_url: "http://localhost:3000/payment-success",
  cancel_url: "http://localhost:3000/payment-cancel",
});*/
const session = await stripe.checkout.sessions.create({
  mode: "payment",
  line_items: [
    {
      price_data: {
        currency: "inr",
        product_data: {
          name: product.name,
        },
        unit_amount: product.price * 100,
      },
      quantity: 1,
    },
  ],
  success_url: "http://localhost:3000/payment-success",
  cancel_url: "http://localhost:3000/payment-cancel",
});

   res.json({
  url: session.url,
});

};

// Stripe Checkout
export const stripeCheckout = async (req, res) => {};

// Verify Payment
export const verifyPayment = async (req, res) => {};

// Stripe Webhook
export const stripeWebhook = async (req, res) => {};