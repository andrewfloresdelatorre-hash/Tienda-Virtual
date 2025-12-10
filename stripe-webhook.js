import Stripe from 'stripe'
import { buffer } from 'micro'
import { supabase } from '../../lib/supabaseClient'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const config = { api: { bodyParser: false } }

export default async (req, res) => {
  const sig = req.headers['stripe-signature']
  const buf = await buffer(req)
  let event

  try {
    event = stripe.webhooks.constructEvent(buf.toString(), sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    // Insertar orden en Supabase (simple)
    await supabase.from('ordenes').insert([{
      usuario_id: session.metadata?.usuario_id || null,
      total: session.amount_total / 100,
      estado: 'pagado',
      stripe_payment_intent: session.payment_intent
    }])
  }

  res.json({ received: true })
}
