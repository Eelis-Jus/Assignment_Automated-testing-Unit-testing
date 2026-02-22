/*
import { afterEach, beforeEach, describe, expect, test,vi  } from "vitest";
import { getDogImage } from "../controllers/dogController";
import  request  from "supertest";
//import { app } from "../index"
import router from "../routes/dogRoutes"
import * as dogController from "../controllers/dogController"
import { Request, Response } from "express";

vi.mock('../controllers/dogController')

const createMockResponse = () => {
const res: any = {}
res.status = vi.fn().mockReturnThis()
res.json = vi.fn()
return res
}

describe('dog routes',()=>{
    beforeEach(() => {
        vi.clearAllMocks();
    });
    afterEach(() => {
        vi.resetAllMocks();
    });
/*
    test('return dogimage',async()=>{

        vi.mocked(dogController.getDogImage).mockImplementation(
        async (_req:Request, res: Response) => {
            res.status(200).json({ 
                success:true,
                data:{
                imageUrl:"https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
                status: 'success'
                }
            })
        })

        //const req: any ={body:{}}
        const res = await request(app)
            .get('/api/dogs/random')
            .send({})
        //await getDogImage(req,res)
        
        //expect(res.status).toBe(200)
        expect(res.body).toEqual({
           "success":true,
                "data":{
                "imageUrl":"https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
                "status": "success"
                }
        })

    }),
    
    test('return dogimage',async()=>{
        
        vi.mocked(dogController.getDogImage).mockImplementation(
        async (_req:Request, res: Response) => {
            res.status(500).json({ 
                success:false,
                error:"Failed to fetch dog image: Network error"
            })
        })

        //const req: any ={body:{}}
        const res = router.get('/random')
            //.send({})
        //await getDogImage(req,res)
        
        //expect(res.status).toBe(200)
        expect(res).toEqual({
           success:false,
                error:"Failed to fetch dog image: Network error"
        })

    })

    })
//})
    */