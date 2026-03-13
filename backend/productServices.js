import { ProdRepo } from "./prodRepo.js"
import { NotFoundErr } from "./errors.js";

const repo = new ProdRepo();

export class ProductServices {
    async getProductService(id) {
        const result = await repo.getProduct(id)
        console.log('result: ' + result)
        console.log('length ' + result.length)
        if (result.length < 1) {throw new NotFoundErr('No matches found')}
        
        return result
    }
}