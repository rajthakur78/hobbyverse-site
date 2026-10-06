HobbyVerse - Hobbies Website
============================
HOW TO RUN
1. Unzip this folder.
2. Double-click index.html (opens in Chrome, Edge or Firefox).
   No installation or internet needed.

FILES
index.html  - page structure
style.css   - all design, colours and animations (colour variables at the top)
script.js   - pages, hobbies data, animations
assets/     - put your own hero video and photos here

HOW TO ADD YOUR VIDEO AND PHOTOS
1. Copy your files into the assets folder, e.g. assets/hero.mp4
2. Hero video: in script.js set  const VIDEO_SRC='assets/hero.mp4';
3. Tutorial videos/photos: in script.js find  class="slot"  and replace
   those boxes with <video controls src="assets/yourvideo.mp4"></video>
   or <img src="assets/yourphoto.jpg" alt="">

HOW TO EDIT CONTENT (in script.js)
H = hobbies (text, steps, roadmap, gear)
G = cost, season, time, safety, mistakes, places
E = experience stories
pages = layout of every page

HOW TO PUT IT ONLINE
Upload the whole folder to Netlify, Vercel or GitHub Pages.

NOTE: costs, places and stories are sample content. Replace them with real
information before launching.
