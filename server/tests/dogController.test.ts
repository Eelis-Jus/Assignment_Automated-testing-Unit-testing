import { describe, expect, test,vi  } from "vitest";
import { getDogImage } from "../controllers/dogController";
import * as dogService from "../services/dogService"

vi.mock('../services/dogService')

const createMockResponse = () => {
const res: any = {}
res.status = vi.fn().mockReturnThis()
res.json = vi.fn()
return res
}

describe('dogcontroller tests',()=>{
    test('return dogimage',async()=>{
        //const _req: any ={body:{test:"test"}}
        const _req: any = { body: {}}
        const res = createMockResponse()

        const payload={
                imageUrl:"https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
                status: 'success'
        }

        vi.mocked(dogService.getRandomDogImage).mockResolvedValue(payload)
        await getDogImage(_req,res)
        
        //expect(res.status).toHaveBeenCalledWith(200)
        //expect(res.json).toHaveBeenCalledWith({"success":true})
        expect(res.json).toHaveBeenCalledWith(
            {
                "data": {
          "imageUrl": "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
          "status": "success",
        },
        "success":true,
    },
)
      //  expect(res.json).toContain({
      //      imageUrl:"https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
      //          status:'success'
      //  })
    })
})