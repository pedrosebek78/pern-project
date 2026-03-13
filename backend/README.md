ENDPOINTS:

GET     /api/products/
GET     /api/products/:id
POST    /api/products/
PUT     /api/products/:id
DELETE  /api/products/:id

MODELS:

product
    name char
    image char
    price float
    created_at timestamp
    updated_at timestamp

PORT=3001
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=password
DB_PORT=5432
DB_NAME=pern_db
NOT_FOUND_STATUS_CODE=404
BAD_REQ_STATUS_CODE=400
SERVER_ERROR_STATUS_CODE=500
MIN_INTERVAL_REQ=10000
REQ_PER_INTERVAL=10
