# Mohammed Tabrez Portfolio

A premium full-stack portfolio built with a Vite + React frontend and an Express backend. The UI is designed to feel futuristic, polished, and easy to customize once you want to swap in updated resume details, projects, media, and branding.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Framer Motion, React Icons, Three.js
- Backend: Node.js, Express, Mongoose
- Storage: MongoDB if `MONGO_URI` is provided, otherwise a local JSON fallback for contact messages

## Project Structure

```text
Portfolio/
  frontend/   # React app
  backend/    # Express API
```

## Local Setup

### 1. Install dependencies

```bash
npm install
cd frontend
npm install
cd ../backend
npm install
```

Or install everything with one command after the root install:

```bash
npm run install:all
```

### 2. Configure environment variables

Backend:

```bash
cd backend
copy .env.example .env
```

Frontend:

```bash
cd frontend
copy .env.example .env
```

### 3. Run both apps together

```bash
cd ..
npm run dev
```

This starts:

- Frontend on `http://localhost:5173`
- Backend on `http://localhost:5000`

### 4. Run separately if needed

```bash
cd backend
npm run dev
```

The API runs on `http://localhost:5000`.

### 4. Run the frontend

```bash
cd frontend
npm run dev
```

The site runs on `http://localhost:5173`.

## Environment Variables

### Backend `.env`

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=
```

If `MONGO_URI` is empty, messages are stored in `backend/src/data/messages.json`.

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Customizing Content

- Update personal content in `frontend/src/data/portfolioData.js`
- Replace the resume file at `frontend/public/assets/resume.pdf`
- Swap placeholder media URLs in the same data file
- Adjust colors and effects in `frontend/tailwind.config.js` and `frontend/src/index.css`

## Deployment

### Frontend on Vercel or Netlify

1. Import the `frontend` folder as a separate project
2. Set `VITE_API_URL` to your deployed backend URL, for example:

```env
VITE_API_URL=https://your-backend.onrender.com/api
```

3. Build command:

```bash
npm run build
```

4. Output directory:

```text
dist
```

### Backend on Render

1. Create a new Web Service pointing to the `backend` folder
2. Add environment variables:
   `PORT=5000`
   `CLIENT_URL=https://your-frontend-domain.vercel.app`
   `MONGO_URI=your_mongodb_connection_string` (optional but recommended)
3. Build command:

```bash
npm install
```

4. Start command:

```bash
npm start
```

## Notes

- The site already includes content derived from your resume and uses clear placeholders where you may want to replace or expand details later.
- Contact form submissions work even before MongoDB is configured.
