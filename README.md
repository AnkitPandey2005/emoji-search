# Food-Emoji

A React project built with Vite and styled using Tailwind CSS. This app features an emoji search with meme cards displayed in a responsive grid layout.

## Installation and Setup

1. Create the React project using Vite:  

   Enter `food-emoji` as the project name when prompted.

2. Navigate into the project folder and install Tailwind CSS with the Vite plugin:  


3. Update `vite.config.js` to include the necessary plugins:  


4. Import Tailwind in `index.css`:  


5. Clean up the default starter files (`index.css`, `App.jsx`, `main.jsx`) to prepare for custom development.

## Folder Structure

src/
components/
Navbar.jsx
SearchBar.jsx
MemeCard.jsx
pages/
Home.jsx
App.jsx
index.css


## Development Overview

- Built a responsive **Navbar** stretched to the width of the meme grid.  
- Created a **Search Bar** component for filtering emojis and memes.  
- Developed **Meme Card** and **Meme Grid** components to display fetched meme data.  
- Used the **useEffect** hook inside `Home.jsx` to fetch data from an API.  
- Implemented search functionality to filter meme results dynamically.  
- Assembled all components within `Home.jsx` to complete the UI.

