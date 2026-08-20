
# Hospital Appointment System

An ITUE301 Hospital Appointment System built with React, Express.js, MongoDB, and Mongoose.

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Backend Setup

```powershell
cd backend
npm install
npm start
```

The backend API runs at `http://localhost:5000`.

## MongoDB Setup

Install MongoDB locally and start the MongoDB Windows service:

```powershell
net start MongoDB
```

Start MongoDB before starting the backend.

## Environment Variables

Create `backend/.env` using the root `.env.example` as a reference:

```env
PORT=5000
MONGO_URI=your_private_mongodb_connection_string
```

`PORT` sets the Express server port. Set `MONGO_URI` privately in `backend/.env`; do not commit credentials or connection strings to source control.
