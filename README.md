# ResumeCraft – AI Resume Builder

## Environment Variables

Create a `backend/.env` file:

dotenv
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/resumecraft
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
GOOGLE_CLIENT_ID=your_google_client_id
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_email
BREVO_SENDER_NAME=ResumeCraft


Create a `frontend/.env` file:

dotenv
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id


Replace the placeholders with your credentials, and ensure the variable names match your backend configuration. Do not commit your `.env` files.

## Run Locally

Open two separate terminals from the project root.

### Backend

bash
cd backend
npm install
npm run dev


### Frontend

bash
cd frontend
npm install
npm run dev


Open [http://localhost:5173](http://localhost:5173) in your browser.
