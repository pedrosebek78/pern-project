import express from 'express'
import morgan from 'morgan'
import helmet from 'helmet'
import productRouter from './productRouter.js'
import { rateLimiter } from './rate-limit.js'
import db from './con.js'

const app = express();
const port = process.env.PORT;
const notFound = process.env.NOT_FOUND_STATUS_CODE

app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.use((req, res, next) => {
	res
	.setHeader('Access-Control-Allow-Origin', '*')
	.setHeader('Access-Control-Allow-Methods', 'POST, PUT, DELETE')
	.setHeader('Access-Control-Allow-Headers', 'Content-Type')

	console.log(res.getHeaders())
	if (req.method === 'OPTIONS') {
		res.writeHead(200)
		res.end();
		return;
	}

	next();
})

app.use(rateLimiter)
app.use("/api/products", productRouter)

// Not found
app.use((req, res) => {
	res.status(Number(notFound)).json({
		success : false,
		message : 'Route not implemented'
	})
})

try {
	await db.query('SELECT NOW()')
	console.log('DB initialized')
	app.listen(port, () => {
		console.log("Server is running on port " + port);
	})

} catch (error) {
	console.log('Failed to run the server\n');
	console.log(error.message)
	process.exit(1);
}




