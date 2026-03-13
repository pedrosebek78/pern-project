class Api {
    getProducts(fn) {
        fetch('http://localhost:3001/api/products')
        .then((response) => response.json())
        .then((json) => fn(json))    
    }

    postProduct(name, img, price) {
        console.log(name, img, price)
        fetch('http://localhost:3001/api/products', {
            method: 'POST',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify({
                name: name,
                image: img,
                price: price
            })
        })
        
        .then((response) => console.log(response))
    }

    editProduct(id, name, img, description, price) {
        fetch(`http://localhost:3001/api/products/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                name: name,
                image: img,
                description: description,
                price: price
            })
        })
        .then((response) => console.log(response))
    }

    deleteProduct(id) {
        fetch(`http://localhost:3001/api/products/${id}`, {method: 'DELETE'})
        .then((response) => console.log(response))
    }
}

export const api = new Api();