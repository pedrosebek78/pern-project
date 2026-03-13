import express from 'express'
import { ProdRepo } from "./prodRepo.js"
import { ProductServices } from "./productServices.js";

const sv = new ProductServices();
const repo = new ProdRepo();

const app = express();
app.use(express.json())

export const getAllProducts = async (req, res) => {
    try {
        const result = await repo.getAllProducts();
        res.json(result)
    } catch (error) {
        res
            .status(Number(error.status))
            .json({
                success : false,
                error : error.message
            })
    }
}

export const getProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await sv.getProductService(id)
        res.json(result)
    } catch (error) {
        res
            .status(Number(error.status))
            .json({
                success : false,
                error : error.message
            })
    }
}

export const postProduct = async (req, res) => {
    try {
        const {name, image, price} = req.body
        const result = await repo.postProduct(name, image, price)
        res.json(result)
    } catch (error) {
        console.log(error.message)
        res
            .status(500)
            .json({
                success : false,
                error : error.message
            })
    }
}

export const updateProduct = async (req, res) => {
    try {
        const {id} = req.params;
        const {name, image, description, price} = req.body
        const result = await repo.updateProduct(id, name, image, description, price)
        res.json(result)
    } catch (error) {
        res
            .status(Number(500))
            .json({
                success : false,
                error : error.message
            })
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await repo.deleteProduct(id)
        res.json(result)
    } catch (error) {
        res
            .status(Number(error.status))
            .json({
                success : false,
                error : error.message
            })
    }
}

