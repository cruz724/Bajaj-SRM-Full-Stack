# SRM Full Stack Engineering Challenge

A full-stack project built for processing hierarchical parent-child relationships and returning structured REST API payload. Includes a Node.js/Express backend algorithm solver and a React (Vite) frontend for nice visualizations.

## Tech Stack
- **Backend:** Node.js, Express, CORS
- **Frontend:** React, Vite, Vanilla CSS (Glassmorphism design), Lucide-React for icons
- **Deployment Ready:** Vercel (Frontend) and Render (Backend)

## Features
- **Validation:** Strict `X->Y` validation logic.
- **Tree and Graph construction:** Multi-parent resolution (first-wins), pure cyclic component identification.
- **Cycle Detection & Depth Calculation.**

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd <your-folder>
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
The backend server will run at `http://localhost:3000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The frontend will be available at `http://localhost:5173`. Make sure the backend serves at port 3000, or copy the `.env` variable for Vercel.

## Deployment Instructions

### Backend (Render)
1. Fork / push this code to a public GitHub repository.
2. Sign in to Render and create a new Web Service.
3. Select your repository.
4. Set the Root Directory to `backend`.
5. Build command: `npm install`
6. Start command: `npm start`
7. Copy the external URL once deployed.

### Frontend (Vercel)
1. Log into Vercel and create a new project.
2. Select your repository.
3. The framework preset should auto-detect "Vite".
4. Set the Root Directory to `frontend`.
5. Under Environment Variables, add:
   `VITE_API_URL` = `<your-backend-render-url>`
6. Deploy. Vercel will handle the routing via the `vercel.json` provided.

## Preview
> Start the application and test with:
```
A->B
A->C
B->D
C->E
E->F
X->Y
Y->Z
Z->X
P->Q
Q->R
G->H
G->H
G->I
hello
1->2
A->
```
