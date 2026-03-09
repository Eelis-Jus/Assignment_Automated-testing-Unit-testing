import { describe, expect, test } from 'vitest'
import request from 'supertest'
import router from '../routes/dogRoutes'
//import { app } from '../index'

describe('dog API', () => {
test('get random dog image', async () => {
const response = await request ('http://localhost:5000').get('/api/dogs/random')
expect(response.status).toBe(200)
expect(response.body.success).toBe(true)
expect(response.body).toHaveProperty('data')
expect(response.body.data).toHaveProperty('imageUrl')
expect(typeof response.body.data.imageUrl).toBe('string')
}),
test('get error from invalid request', async ()=>{
    const response = await request ('http://localhost:5000').get('/api/dogs/invalid')
expect(response.status).toBe(404)
expect(response.body).toHaveProperty('error')
expect(response.body.error).toBe('Route not found')
})
})