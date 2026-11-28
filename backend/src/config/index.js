import dotenv from 'dotenv';



dotenv.config();


const configuredOrigins = [process.env.FRONTEND_URL, process.env.CORS_ORIGIN]
    .filter(Boolean)
    .flatMap((value) => value.split(',').map((url) => url.trim()).filter(Boolean));

const corsOrigins = [...new Set([...configuredOrigins, 'http://localhost:5173', 'http://127.0.0.1:5173'])];

const config = {
    port: process.env.PORT || 5001,

    mongoDb: {
        uri: process.env.MONGODB_URL
    },

    api: {
        prefix: '/api',
        version: 'v1',
        route: {
                auth: '/auth',
        }
    },

     cors: {
        origin: corsOrigins,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    }

}

export default config;