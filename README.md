# Moroccan History Website

## Overview
An illustrated, responsive French-language guide to Moroccan history, arts, traditions, regions, and travel planning. The home page links to a separate page for each topic and features a manually controlled carousel of destinations from several Moroccan regions. Visitors can choose between traditional green, Chefchaouen blue, and terracotta color palettes; their choice is remembered across pages. The interface uses contemporary Moroccan-inspired colors and geometric details.

## Project Structure
```
moroccan-history-website
├── index.html
├── pages/
│   ├── arts.html
│   ├── football.html
│   ├── history.html
│   ├── regions.html
│   └── travel.html
├── css/
│   └── styles.css
├── images/
│   ├── essaouira-medina.jpg
│   ├── food-mint-tea.jpg
│   ├── food-pastilla.jpg
│   ├── food-tagine.jpg
│   ├── food-tanjia-couscous.jpg
│   ├── football-exhibit-boots.svg
│   ├── football-exhibit-medal.svg
│   ├── football-exhibit-scarf.svg
│   ├── football-exhibit-shirt.svg
│   ├── football-exhibit-ticket.svg
│   ├── football-exhibit-trophy.svg
│   ├── moroccan-pottery.jpg
│   ├── moroccan-zellige-fes.jpg
│   └── rabat-medina.jpg
├── js/
│   ├── main.js
│   └── regions-map.js
└── README.md
```

## Guide contents
- **Histoire**: A simplified timeline with clickable date modals containing additional historical context and contemporary heritage photos, dynasty summaries, and key milestones.
- **Arts & traditions**: Illustrated introductions to zellige, pottery, crafts, and Gnawa music, with a video.
- **Football marocain**: A museum-style visit through key milestones of the national teams, the Atlas Lions, women's football, and supporter culture. Clickable story cards open detailed collection notes with credited Commons archive images where verified; a native image viewer adds zoom and keyboard/touch-friendly previous/next navigation, while clearly labeled local SVG artwork remains where no suitable archival photo was found.
- **Villes & régions**: An interactive map with labeled, searchable city markers for 31 cities in 12 regions, a photo gallery of four destinations, food photos, and an archival film. Selecting a city shows its highlights, traditions, local foods, and a matching food photo; city cards below provide another way to browse.
- **Informations pratiques**: Sample itineraries, transport pointers, travel tips, official visitor information, and an archival film.
- Image and video sources and their licenses are listed in the relevant page footer.

## Run locally
Open `index.html` in a modern browser. Most images are stored locally; the Commons photos in the football museum, embedded videos, and official tourism link require an internet connection.

## Vercel Web Analytics
This is a plain HTML site, so Vercel Analytics is integrated using the CDN script tag approach (`https://cdn.vercel-insights.com/v1/script.js`) on each page. No npm package or build step is required. Enable Web Analytics for the project in the Vercel dashboard and redeploy to collect page views. The site uses the recommended initialization script pattern with `window.va` for optimal performance and compatibility with the latest Vercel Analytics features.

## Media attribution
Page footers include attribution and license links for third-party photographs and videos. Keep those credits if the media is reused. The regional city map is a custom illustration.