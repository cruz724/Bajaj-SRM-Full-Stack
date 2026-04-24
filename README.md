# SRM Full Stack Engineering Challenge

A full-stack web application built for processing hierarchical parent-child relationships and returning structured REST API responses.

This project was developed for the **SRM Full Stack Engineering Challenge** using:

- **Backend:** Node.js + Express.js  
- **Frontend:** React.js + Vite  
- **Hosting:** Render + Vercel  

---

## Live Project Links

### Frontend (Vercel)
https://bajaj-srm-full-stack.vercel.app/

### Backend API Base URL
https://bajaj-srm-full-stack.onrender.com

### API Endpoint
POST https://bajaj-srm-full-stack.onrender.com/bfhl

### GitHub Repository
https://github.com/cruz724/Bajaj-SRM-Full-Stack

---

## Tech Stack

### Backend
- Node.js
- Express.js
- CORS

### Frontend
- React.js
- Vite
- CSS
- Responsive UI

### Deployment
- Vercel (Frontend)
- Render (Backend)

---

## Features

### Backend
- POST `/bfhl` REST API
- Validates edge format (`X->Y`)
- Detects invalid entries
- Detects duplicate edges
- Builds hierarchy trees
- Handles multiple disconnected trees
- Detects cycles
- Calculates depth
- Generates summary response

### Frontend
- Input edges line-by-line or comma-separated
- Calls deployed backend API
- Displays structured response in clean UI
- Error handling
- Responsive design

---

## Input Format

Users can enter:

### Line by Line

```text
A->B
A->C
B->D
