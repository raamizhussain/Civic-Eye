# CivicEye

A web application for reporting and tracking civic issues in your community.

## Features

- Report civic issues with title, category, description, and image
- Automatic geolocation capture
- Image upload with preview
- View all submitted reports
- Clean and minimal UI

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for image hosting)

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. Create the uploads directory:
   ```bash
   mkdir uploads
   ```

5. Start the server:
   ```bash
   node server.js
   ```

6. Visit `http://localhost:3000` in your browser

## Environment Variables

- `PORT`: The port number for the server (default: 3000)
- `MONGODB_URI`: MongoDB connection string
- `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Your Cloudinary API key
- `CLOUDINARY_API_SECRET`: Your Cloudinary API secret

## Project Structure

```
civiceye/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── uploads/
├── server.js
├── package.json
└── .env
```

## Technologies Used

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express
- Database: MongoDB
- Image Upload: Cloudinary
- File Upload: Multer 