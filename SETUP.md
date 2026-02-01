# Quick Setup Guide

## Prerequisites
- Node.js 18 or higher
- npm or yarn

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# On Windows PowerShell:
Copy-Item .env.example .env

# On Mac/Linux:
cp .env.example .env

# Edit .env and set your JWT_SECRET (use a strong random string)
# Example: JWT_SECRET=your-super-secret-key-here

# Start the backend server
npm run dev
```

The backend will start on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
# On Windows PowerShell:
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# On Mac/Linux:
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# Start the frontend development server
npm run dev
```

The frontend will start on `http://localhost:3000`

### 3. Access the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You'll see the landing page with animations
3. Click "Sign Up" to create an account
4. After registration, you'll be redirected to the dashboard
5. Navigate to "Deals" to browse available deals
6. Click on any deal to view details and claim it

## Sample Data

The backend automatically creates sample deals on first run:
- 6 sample deals (mix of public and locked)
- Categories: Cloud Services, Productivity, Payment Processing, Design Tools, Communication

## Testing the Flow

1. **Register a new account**
   - Go to `/register`
   - Fill in your details
   - You'll be automatically logged in

2. **Browse deals**
   - Go to `/deals`
   - Use filters and search
   - Click on any deal card

3. **Claim a public deal**
   - Click on a deal with "Available" badge
   - Click "Claim This Deal"
   - You'll be redirected to dashboard

4. **Verify account (for locked deals)**
   - Go to dashboard
   - Click "Verify Account" button (if shown)
   - Or use the verify endpoint directly

5. **Claim a locked deal**
   - After verification, go back to deals
   - Find a deal with "Locked" badge
   - Claim it (now allowed)

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Verify Node.js version: `node --version` (should be 18+)
- Delete `node_modules` and run `npm install` again

### Frontend won't start
- Check if port 3000 is already in use
- Verify `.env.local` file exists with correct API URL
- Delete `.next` folder and `node_modules`, then run `npm install` again

### API calls failing
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify `NEXT_PUBLIC_API_URL` in `.env.local` matches backend URL

### Images not loading
- Check internet connection (images are from Unsplash CDN)
- Verify `next.config.js` has correct image domain configuration

## Development Tips

- Backend uses file-based storage (JSON files in `backend/data/`)
- Data persists between server restarts
- To reset data, delete `backend/data/` folder and restart server
- Backend auto-creates sample deals on first run

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```
