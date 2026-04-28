import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/health', (c) => {
  
  return c.json({ 
    status: 'ok', 
    service: 'ai-sales-api',
    uptime: process.uptime()
  })
})


const port = 3001
console.log(`Server is running on port ${port}`)

serve({
  fetch: app.fetch,
  port
})