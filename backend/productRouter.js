import express from 'express'
import { deleteProduct, getAllProducts, getProduct, postProduct, updateProduct} from './productController.js'

const router = express.Router();

router.get("/", getAllProducts)
router.get("/:id", getProduct)
router.post("/", postProduct)
router.put("/:id", updateProduct)
router.delete("/:id", deleteProduct)

export default router