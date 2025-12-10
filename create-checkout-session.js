import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  try {
    const { items } = req.body
    const line_items = items.map(it => ({
      price_data: {
        currency: 'usd',
        product_data: { name: it.nombre, images: [it.imagen_url] },
        unit_amount: Math.round(Number(it.precio) * 100)
      },
      quantity: it.cantidad || 1
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/carrito`
    })

    res.json({ id: session.id, url: session.url })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
