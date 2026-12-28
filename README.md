PlanMate AI – Smart Travel Planner

PlanMate AI is an AI-powered travel planning web application that helps users create personalised travel itineraries based on their destination, travel dates, budget and interests.

It uses Google’s Gemini AI to generate day-wise travel plans, along with budget breakdowns, weather information and useful travel tips.

## LIVE DEMO
[Visit PlanMate AI](https://planmate-1-gs2k.onrender.com)

Features

* AI-Powered Itinerary Generation: Generate personalised, day-wise travel itineraries using Google Gemini AI.
* Custom Travel Planning: Enter your destination, travel dates, budget and interests to generate a customised plan.
* Budget Breakdown: View an estimated budget distribution for accommodation, food, transportation and activities.
* Weather Information: Get weather information for your selected destination.
* Travel Tips: Receive useful tips to help plan your trip.
* Trip Storage: Generated travel plans can be saved to MongoDB.


## Source Code
[View on GitHub](https://github.com/shruti-bhargav/planmate)

Tech Stack

Frontend

* Next.js
* React.js
* TypeScript
* Tailwind CSS

Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

APIs & Services

* Google Gemini API
* OpenWeather API

How It Works

1. Enter your travel destination.
2. Select your start and end dates.
3. Set your estimated travel budget.
4. Add your travel interests.
5. Generate your personalised travel plan.
6. Explore your itinerary, budget breakdown, weather information and travel tips.

Project Structure

Planmate/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── package.json
│   └── ...
│
├── .gitignore
├── package.json
└── README.md

Getting Started

Prerequisites

* Node.js and npm
* MongoDB connection URI
* Google Gemini API key
* OpenWeather API key

1. Clone the repository

git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Planmate

2. Set up the backend

cd backend
npm install

Create a .env file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
OPENWEATHER_KEY=your_openweather_api_key

Start the backend:

npm run dev

3. Set up the frontend

Open another terminal:

cd frontend
npm install
npm run dev

Open http://localhost:3000 in your browser.

Future Improvements

* Add user authentication.
* Introduce a trip history dashboard.
* Improve input validation and error handling.
* Add more customisation options for travel itineraries.

Author

Shruti Bhargav

Computer Science Engineering | Full Stack Development

⸻

Built as a personal project to explore AI-powered travel planning and full-stack web development.## Live Demo
