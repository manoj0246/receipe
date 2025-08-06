React Recipe Finder App
This is a modern, single-page web application built with React that allows users to search for recipes. It fetches data from the public TheMealDB API and displays the results in a clean, attractive, and responsive user interface.

This project is built as a single, self-contained component with all the necessary CSS included directly in the App.jsx file. This approach simplifies the setup process by removing the need for any CSS preprocessors or complex configuration.

Features
Live API Integration: Fetches recipe data in real-time from TheMealDB API.

Dynamic Search: Users can search for any type of dish, and the results update instantly.

Interactive UI: A clean, card-based layout for browsing recipes.

Detailed Recipe Modal: Clicking on a recipe opens a detailed view with an image, a full list of ingredients, and step-by-step instructions.

Fully Responsive: The design is optimized for all screen sizes, from mobile phones to desktops.

Self-Contained: All styles are included directly in the component file, making setup incredibly simple.

Loading & Error States: The app provides clear feedback to the user while fetching data or if an error occurs.

Getting Started
Follow these instructions to get a copy of the project up and running on your local machine.

Prerequisites
You will need to have Node.js and npm (Node Package Manager) installed on your computer.

Installation
Create a New React Project with Vite

Open your terminal and run the following command to create a new React project.

npm create vite@latest recipe-finder-app -- --template react

Navigate to the Project Directory

cd recipe-finder-app

Install Dependencies

This project requires lucide-react for icons. Run the following commands to install the necessary packages.

npm install
npm install lucide-react

Replace the Application Code

In your code editor (like VS Code), open the src/App.jsx file.

Delete all the existing content inside it.

Copy the entire code from the "React Recipe Finder App (Self-Contained)" canvas and paste it into the empty App.jsx file.

Clean Up the CSS File

Open the src/index.css file.

Delete all the content inside it. This is important because all the necessary styles are already included within the App.jsx component.

Running the Application
Start the Development Server

In your terminal, run the following command:

npm run dev

View Your Application

Open your web browser and navigate to the local URL provided in your terminal (it's usually http://localhost:5173). You should now see the Recipe Finder app in action!

Technologies Used
React: A JavaScript library for building user interfaces.

Lucide React: A library of beautiful and consistent icons.

TheMealDB API: A free, public API for fetching recipe data.

CSS-in-JS: All styles are written directly in the component file for simplicity.
