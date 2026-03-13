import db from './con.js'

export class ProdRepo {

    async getAllProducts() {
        const text = 'SELECT * FROM products ORDER BY created_at DESC'
        const result = await db.query(text)
        return result.rows
    }

    async getProduct(id) {
        const text = 'SELECT * FROM products WHERE id = $1'
        const values = [id]
        const result = await db.query(text, values)
        return result.rows
    }

    async postProduct(name, image, price) {
        const text = 'INSERT INTO products (name, image, price) VALUES ($1, $2, $3) RETURNING *'
        const values = [name, image, price]
        const result = await db.query(text, values)
        return {
            success : true,
            data : result.rows
        }
    }

    async updateProduct(id, name, image, description, price) {
        const text =`   
                        UPDATE products 
                        SET name = $2, 
                            image = $3,
                            description = $4,
                            price = $5,
                            updated_at = NOW() 
                        WHERE id = $1
                        RETURNING *
                    `;
        const values = [id, name, image, description, price]
        const result = await db.query(text, values)
        console.log('return: ', result)
        
        return {
            success : true,
            data : result.rows
        }
    }

    async deleteProduct(id) {
        const text = 'DELETE FROM products WHERE id = $1'
        const value = [id]
        const result = await db.query(text, value)
        const rows = JSON.stringify({
            success : true,
            command : result.command,
            rowCount : result.rowCount
        })
        return rows
    }
}