
import { afterEach, beforeEach, describe, expect, test,vi  } from "vitest";
import { getRandomDogImage } from "../services/dogService";
import * as dogService from "../services/dogService"

//vi.mock('../services/dogService')



describe('dogservice tests',()=>{

    beforeEach(() => {
        global.fetch = vi.fn()
    })
    afterEach(() => {
        vi.clearAllMocks()
        vi.resetAllMocks()
    })

    test('return dogimage',async()=>{
        //const res = createMockResponse()
        vi.mocked(fetch).mockResolvedValue({
            
        ok: true,
        json: async () => ({
                message: "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
                status: "success",
            })
        } as any)
        
        const result = await getRandomDogImage()
        
        expect(fetch).toHaveBeenCalledOnce() //yritin tätä myös mallia expect(global.fetch).toHaveBeenCalledOnce() ja sekin toimi 

        expect(result).toEqual({
          "imageUrl": "https://images.dog.ceo/breeds/stbernard/n02109525_15579.jpg",
          "status": "success",
            })

    }),
    test('negative test',async()=>{
        //const res = createMockResponse()
        vi.mocked(fetch).mockResolvedValue({
        "ok": false,
        "status": 500
        } as any)

       // const result = await getRandomDogImage()
        
       await expect(getRandomDogImage()).rejects.toThrow("Failed to fetch dog image: Dog API returned status 500")    
    } )

    })

    