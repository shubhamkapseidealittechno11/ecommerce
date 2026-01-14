const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const createPaymentIntent = async (req, res) => {
    try {
        const { amount, currency = 'inr' } = req.body;

        if (!amount) {
            return res.status(400).json({ message: 'Amount is required' });
        }

        // Stripe requires approximately $0.50 USD minimum. For INR this is around ₹50.
        // We act conservative and enforce 50.
        if (currency === 'inr' && amount < 50) {
            return res.status(400).json({ message: 'Amount must be at least ₹50 for Stripe payments. Please add more items to your cart.' });
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100), // Stripe expects amount in cents/lowest unit. Math.round to avoid floating point issues.
            currency,
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.status(200).json({  
            clientSecret: paymentIntent.client_secret,
            id: paymentIntent.id
        });
    } catch (error) {
        console.error('Stripe Error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPaymentIntent
};