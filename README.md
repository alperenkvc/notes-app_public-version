# Notes App

A full-stack notes application with React frontend and Node.js backend.

## Setup

### Backend Setup

1. Navigate to the `backend` directory
2. Copy `config.example.json` to `config.json`
3. Update the MongoDB connection string in `config.json` with your database credentials:
   - Replace `username` with your MongoDB username
   - Replace `password` with your MongoDB password
   - Replace `your-cluster` with your actual cluster name
   - Replace `your-app` with your app name
4. Install dependencies: `npm install`
5. Start the server: `npm start`

### Frontend Setup

1. Navigate to the `frontend/notes-app-frontend` directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Important Security Notes

- **Never commit your actual `config.json` file** - it contains sensitive database credentials
- The `config.json` file is already added to `.gitignore` to prevent accidental commits
- Use environment variables for production deployments
- Keep your database credentials secure and private

## Project Structure

```
├── backend/           # Node.js API server
├── frontend/          # React frontend application
└── README.md          # This file
```

## Features

- Create, read, update, and delete notes
- User authentication
- Responsive design
- Real-time updates
