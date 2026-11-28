# Occult Science Portal - Frontend

This folder contains the React web application for the Occult Science Portal.
It provides the public institute website and separate student, educator, and
admin portal experiences.

The backend API is in [`../backend`](../backend). During local development,
run the backend and frontend in separate terminals.

## What is included

- Public home page with courses, institute information, gallery, tools, and
  contact sections.
- Role-based login for students, educators, and admins.
- Separate portal routes for each role.
- Shared theme and navigation controls.
- Student, educator, and admin portal dashboards.
- Reusable modal, toast, image, and logout components.

Most portal data is currently sample/demo data held in frontend modules. The
backend currently provides authentication and role-check endpoints, not
production course or administration APIs.

## Technology

- React 19
- Vite
- React Router
- Zustand for shared authentication state
- Axios for API calls
- Tailwind CSS 4 and the Vite Tailwind plugin
- Lucide React icons

## Requirements

- Node.js and npm
- The backend and a reachable MongoDB instance for login/session features

## Local setup

From the `frontend` directory:

```sh
npm install
npm run dev
```

Vite normally serves the application at `http://localhost:5173`. Start the
backend in another terminal first if you need login or session verification.

## Environment variables

For local development, the Axios client uses
`http://localhost:5001/api/` automatically. For a production build, create a
`.env.production` file in this directory and set the API base URL:

```dotenv
VITE_PROD_BASE_URL=https://your-api-host.example/api/
```

The value should include the backend `/api/` prefix. Do not put backend secrets
or database credentials in frontend environment variables; Vite variables are
included in browser code.

## Routes

| Path | Page | Required role |
| --- | --- | --- |
| `/` | Public site (`MainPage`) | None |
| `/student` | Student portal | `student` |
| `/educator` | Educator portal | `educator` |
| `/admin` | Governance/admin portal | `admin` |

`src/App.jsx` checks the current user's role before rendering a portal route.
While the app checks the session cookie on startup, it waits rather than
redirecting immediately. If there is no valid session, protected routes return
to `/`.

## Login and session flow

1. `RoleAuthPortal` collects a role, email, and password.
2. The Zustand action in `src/store/useAuthstore.js` posts them to
   `/api/auth/login` through the shared Axios client.
3. The backend sets an HTTP-only JWT cookie. Axios has `withCredentials: true`
   so browser requests include that cookie.
4. On app startup and after a page refresh, the store calls
   `/api/auth/check-auth` to restore the user and role from the cookie.
5. `App.jsx` uses that role to guard `/student`, `/educator`, and `/admin`.
6. The shared `LogoutButton` calls the store logout action. On success, the
   backend clears the cookie, the store clears `authUser`, and the browser
   navigates back to `/`.

The role names must match the backend exactly: `student`, `educator`, and
`admin`.

## Source layout

```text
src/
  App.jsx                 Route definitions and role checks
  main.jsx                React entry point and BrowserRouter
  App.css, index.css      Application and global styles
  assets/                 Images and local visual assets
  components/
    AdminComponents/      Admin and governance UI
    EduicatorsComponents/ Educator portal UI (folder spelling as in source)
    studentsComponents/   Student portal UI
    dashboardComponents/  Public website sections and role login
    common/               Shared components, including LogoutButton
  data/
    admin/                Sample governance data
    dashboard/            Sample public-site data
    eduicator/             Sample educator data (folder spelling as in source)
    student/               Sample student data
  libs/
    axios.js              Shared API client and base URL
  page/
    MainPage.jsx           Public site
    StudentPortalPage.jsx
    EducatorPortalPage.jsx
    GovernanceDashboardPage.jsx
  store/
    useAuthstore.js        Login, logout, and cookie session state
  utils/                   Small shared frontend utilities
```

## Data and persistence notes

- Authentication state is kept in Zustand memory and restored from the
  HTTP-only cookie after refresh.
- Student course and ticket state is saved in browser `localStorage`.
- Some portal content, including educator and admin dashboard data, is
  initialized from local sample-data files and is not saved to the backend.
- Theme preferences use browser `localStorage`.

These are useful for UI development, but they are not a replacement for a
backend data API.

## Development scripts

Run commands from this `frontend` directory.

| Command | Result |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates the production bundle in `dist/`. |
| `npm run preview` | Serves the built bundle locally for preview. |
| `npm run lint` | Runs ESLint over the frontend source. |

## Troubleshooting

- **API request fails:** Confirm the backend is running on port `5001` and
  `src/libs/axios.js` points to the right API base URL.
- **CORS or cookie issue:** Confirm the frontend origin is allowed by backend
  `FRONTEND_URL` or `CORS_ORIGIN`, and do not remove `withCredentials: true`.
- **Refresh returns to the home page:** The session cookie may be missing,
  expired, or rejected by the backend. Check the browser network response for
  `/api/auth/check-auth`.
- **Wrong portal opens or redirects:** Check the selected role spelling and
  confirm the backend response role is `student`, `educator`, or `admin`.

For backend setup, API details, and current authentication limitations, see
[`../backend/README.md`](../backend/README.md).
