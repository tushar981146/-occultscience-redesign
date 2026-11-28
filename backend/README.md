# Occult Science Portal - Backend

This folder contains the Express API for the Occult Science Portal. It connects
to MongoDB, handles login/session cookies, checks user roles, and provides a
small API health endpoint.

The frontend is in [`../frontend`](../frontend). Start the backend and frontend
in separate terminals during local development.

## What the backend does

- Starts an Express server and connects to MongoDB.
- Mounts authentication endpoints under `/api/auth`.
- Signs JWTs and places them in an HTTP-only cookie.
- Verifies the cookie when the frontend restores a session after refresh.
- Restricts role-specific API routes to `student`, `educator`, or `admin`.
- Returns JSON errors through a shared error handler.

Most portal content is currently sample frontend data. The backend does not yet
provide course, attendance, admission, or governance data APIs.

## Technology

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- `bcryptjs` for password hashing when creating a user
- `jsonwebtoken` for session tokens
- `cookie-parser` and CORS for cookie-based frontend requests

Cloudinary configuration exists in `src/config/cloudinary.js`, but it is not
currently connected to an API route.

## Requirements

- Node.js and npm
- A MongoDB instance, local or hosted

## Local setup

Run these commands from the `backend` directory:

```sh
npm install
```

Create a `.env` file in this directory. Do not commit the real `.env` file or
put real secrets in documentation.

```dotenv
PORT=5001
NODE_ENV=development
MONGODB_URL=mongodb://127.0.0.1:27017/occultscience
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:5173
```

Then start the API:

```sh
npm run dev
```

For a normal Node.js start without the file watcher:

```sh
npm start
```

The server defaults to port `5001`. It attempts to connect to MongoDB before
listening. Check the terminal for `MongoDB connected` before trying database
operations.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URL` | Yes | MongoDB connection URI used by Mongoose. |
| `JWT_SECRET` | Yes | Secret used to sign and verify JWTs. Use a long, random value. |
| `PORT` | No | API port. Defaults to `5001`. |
| `NODE_ENV` | No | Set to `production` to enable the cookie `Secure` flag. |
| `FRONTEND_URL` | No | Frontend origin allowed by CORS, for example `http://localhost:5173`. |
| `CORS_ORIGIN` | No | Additional allowed frontend origins. Multiple comma-separated origins are supported. |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary cloud name, only needed if Cloudinary integration is added. |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key, only needed if Cloudinary integration is added. |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret, only needed if Cloudinary integration is added. |

The CORS configuration also allows `http://localhost:5173` and
`http://127.0.0.1:5173` by default. Credentialed requests are enabled so the
browser can send the authentication cookie.

## API routes

All routes below are mounted below the `/api` prefix.

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/test` | Public | Returns a backend connection status message. |
| `POST` | `/api/auth/login` | Public | Accepts `{ "role": "...", "identity": "...", "password": "..." }`; sets the auth cookie and returns identity, role, and token. |
| `GET` | `/api/auth/check-auth` | Valid session cookie | Verifies the cookie and returns the signed-in user's identity and role. |
| `POST` | `/api/auth/logout` | Public | Clears the auth cookie. |
| `GET` | `/api/auth/student` | Student role | Example role-protected endpoint. |
| `GET` | `/api/auth/educator` | Educator role | Example role-protected endpoint. |
| `GET` | `/api/auth/admin` | Admin role | Example role-protected endpoint. |

The frontend Axios client uses `withCredentials: true`, which is required for
the cookie-based login, check-auth, and logout requests.

### Example login request

```json
{
  "role": "student",
  "identity": "student@example.com",
  "password": "your-password"
}
```

Allowed role values are exactly `student`, `educator`, and `admin`.

## Authentication and authorization flow

1. The frontend posts the selected role, email (sent as `identity`), and
   password to `/api/auth/login`.
2. The auth service finds a user by `role` and `identity`. If none is found,
   it creates a user and stores a bcrypt hash of the supplied password.
3. The controller signs a JWT with `JWT_SECRET`, sets it in an HTTP-only
   cookie, and returns the user identity and role.
4. On app startup or browser refresh, the frontend calls
   `/api/auth/check-auth`. A valid cookie restores the Zustand auth state
   before protected frontend routes render.
5. Backend role middleware verifies either the cookie or a Bearer token and
   compares the token role with the route's allowed role:
   - Missing, invalid, or expired token: `401 Unauthorized`
   - Valid token with the wrong role: `403 Forbidden`
6. The shared frontend logout button calls `/api/auth/logout`; the backend
   clears the cookie and the frontend clears its in-memory auth state.

The JWT and cookie currently both expire after seven days. The cookie is
HTTP-only, uses `SameSite=Strict`, and is marked `Secure` in production.

## Important current authentication limitation

The current login service creates a user if no matching role and identity are
found, so the login endpoint also behaves like implicit account creation.
More importantly, it does **not** compare the submitted password with the
stored hash when a matching user already exists. This is not safe for a
production authentication system. Add proper password verification and a
deliberate registration/account-provisioning flow before using real accounts.

The `identity` field is globally unique in the User schema, so the same email
cannot be registered as multiple roles. Do not use the example login payload
as a real credential.

## Source layout

```text
src/
  app.js                    Express middleware, CORS, routes, and errors
  server.js                 Connects to MongoDB, then starts the HTTP server
  config/
    db.js                   Mongoose connection
    index.js                Port, API prefix, and CORS configuration
    utils.js                JWT creation
    cloudinary.js           Cloudinary configuration (not currently routed)
  controller/
    auth.controllers.js     Login, check-auth, and logout HTTP handlers
    error.controllers.js   Shared JSON error response handler
  middleware/
    auth.middleware.js      Token extraction and generic authentication
    authorization.middleware.js Role-based authorization
  models/
    user.modules.js         Mongoose User model
  routes/
    auth.routers.js         Auth and role-check API routes
  services/
    auth.services.js        Login/user lookup and token service
  utils/
    asyncErrorHandler.js    Promise-to-Express error forwarding
    customError.js          Operational HTTP error type
```

## Development scripts

| Command | Result |
| --- | --- |
| `npm run dev` | Starts `src/server.js` with Nodemon. |
| `npm start` | Starts `src/server.js` with Node.js. |
| `npm test` | Not implemented yet; the current script intentionally exits with an error. |

## Troubleshooting

- **MongoDB connection error:** Confirm `MONGODB_URL` is set and the database is
  reachable. The API may still report that it started after logging a database
  connection error, so check both log messages.
- **Browser CORS or cookie error:** Confirm the frontend origin is in
  `FRONTEND_URL` or `CORS_ORIGIN`, and keep `withCredentials: true` enabled in
  the frontend Axios instance.
- **Login returns 401/403 on role routes:** Confirm the JWT cookie is present,
  has not expired, and its role exactly matches the endpoint role.
- **JWT errors:** Confirm `JWT_SECRET` is set consistently whenever the
  backend restarts.
