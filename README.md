# Contact Management Application

Full-stack MERN contact management system.

## Local Setup

### Backend

```
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start server:
```
npm start
```

### Frontend

```
cd frontend
npm install
cp .env.example .env
```

Edit `.env` and set:
```
REACT_APP_API_URL=http://localhost:5000
```

Start application:
```
npm start
```

## Deployment Steps

### Backend Deployment on Render

1. Create account at render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Name: contact-manager-api
   - Environment: Node
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
5. Add environment variables:
   - `PORT` = 5000
   - `MONGODB_URI` = your_mongodb_atlas_connection_string
6. Click "Create Web Service"
7. Note your backend URL: `https://contact-manager-api.onrender.com`

### MongoDB Atlas Setup

1. Create account at mongodb.com/cloud/atlas
2. Create free cluster
3. Database Access → Add Database User
4. Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)
5. Clusters → Connect → Connect your application
6. Copy connection string
7. Replace `<password>` with your database user password
8. Use this as `MONGODB_URI` in Render

### Frontend Deployment on Vercel

1. Create account at vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Add environment variable:
   - `REACT_APP_API_URL` = your_render_backend_url
6. Click "Deploy"
7. Your app will be live at: `https://your-project.vercel.app`

### Alternative: Frontend on Netlify

1. Create account at netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/build`
5. Environment variables:
   - `REACT_APP_API_URL` = your_render_backend_url
6. Click "Deploy site"

### Alternative: Backend on Railway

1. Create account at railway.app
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Configure:
   - Root Directory: `backend`
5. Add environment variables:
   - `PORT` = 5000
   - `MONGODB_URI` = your_mongodb_atlas_connection_string
6. Deploy
7. Settings → Generate Domain to get public URL

## Production Checklist

- Ensure CORS is properly configured in backend
- MongoDB Atlas IP whitelist includes 0.0.0.0/0 or specific IPs
- Frontend `.env` has correct backend URL
- Backend `.env` has valid MongoDB connection string
- All environment variables set in deployment platforms
- Test POST and GET endpoints after deployment
- Verify form submission and contact list loading

## Technology Stack

- Frontend: React
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Deployment: Render/Railway (Backend), Vercel/Netlify (Frontend)
