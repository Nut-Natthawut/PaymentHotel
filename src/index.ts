import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import pmh_routes from './routes/PaymentHotel.js'

const app = new Hono()

app.route('/api/paymenthotel',pmh_routes)

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
