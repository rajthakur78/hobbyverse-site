# HobbyVerse

HobbyVerse is a full-stack hobby discovery website. It helps complete beginners pick a hobby, read a step-by-step guide, check off gear, follow a milestone roadmap and learn from real community experiences.

The project is split into two independent parts:

- **`frontend/`** — a multi-page website built with plain HTML, CSS and JavaScript (one HTML file, one CSS file and one JS file per page, no build step, no framework).
- **`backend/`** — a Java 21 / Spring Boot 3.4 REST API with Spring Data JPA, Bean Validation and an embedded H2 database. It also serves the frontend as static files, so the whole site runs from a single command.

## Features

- **Home** — animated canvas hero, scrolling hobby marquee, sticky card stack for all 7 hobbies, live stats counters, scroll-driven "How it works" section, featured hobby accordion and community story marquees.
- **All Hobbies** — searchable/filterable grid of hobbies loaded from the API.
- **Guides & Tutorials** — per-hobby guide with quick facts, tutorial/gallery placeholders, an interactive gear checklist with progress bar, step-by-step instructions, safety tips, common mistakes and places to try in India.
- **Hobby detail** — combines the full guide, a quick-facts sidebar, related hobbies, the hobby's roadmap (with milestone tracking) and real experiences in one page with a sticky section navigator.
- **Experiences** — filter community stories by hobby and submit a new experience (name, city, hobby, rating, story, tip) through a validated form.
- **Activity Roadmap** — level-by-level milestones per hobby. Milestones can be marked done/undone and progress is saved on the server against an anonymous client ID, with a progress summary across all hobbies.
- **About** — mission, bento feature grid, live counters and an FAQ accordion.
- **Contact** — validated contact form that stores messages in the database.
- **Site-wide** — command palette (`Ctrl + K`) for searching pages and hobbies, light/dark theme toggle persisted in `localStorage`, reading progress bar, toast notifications, reveal-on-scroll animations and full responsive layout.

## Project Structure

```
hobbyverse-site/
├── frontend/
│   ├── index.html            # Home
│   ├── hobbies.html          # All hobbies + filter
│   ├── guides.html           # Guides by hobby
│   ├── hobby.html            # Hobby detail (?id=hiking)
│   ├── experiences.html      # Stories + share form
│   ├── roadmap.html          # Milestone tracker (?hobby=hiking)
│   ├── about.html
│   ├── contact.html
│   ├── favicon.svg
│   ├── css/
│   │   ├── base.css          # Design tokens, reset, typography, buttons, forms, reveal animation
│   │   ├── layout.css        # Navbar, palette, footer, toasts, skeletons, page transitions
│   │   ├── components.css    # Shared cards, chips, timeline, experience card, accordion, form fields
│   │   ├── home.css          # Home page styles
│   │   ├── hobbies.css       # Hobbies page styles
│   │   ├── guides.css        # Guide layout styles
│   │   ├── hobby.css         # Hobby detail styles
│   │   ├── roadmap.css       # Roadmap timeline styles
│   │   ├── experiences.css   # Experiences page styles
│   │   ├── about.css         # About page styles
│   │   └── contact.css       # Contact page styles
│   └── js/
│       ├── theme-init.js     # Applies saved theme before paint
│       ├── api.js            # Fetch wrapper + API client (X-Client-Id handling)
│       ├── icons.js          # Inline SVG icon set + hobby icon/hue helpers
│       ├── common.js         # Nav active state, palette, theme toggle, reveals, counters, toasts, helpers
│       ├── guide-view.js     # Shared guide renderer (facts, media, gear, steps, safety, mistakes, places)
│       ├── roadmap-view.js   # Shared roadmap renderer + milestone toggle handling
│       ├── home.js           # Home page logic
│       ├── hobbies.js        # Hobbies page logic
│       ├── guides.js         # Guides page logic
│       ├── hobby.js          # Hobby detail page logic
│       ├── experiences.js    # Experiences page logic
│       ├── roadmap.js        # Roadmap page logic
│       ├── about.js          # About page stats
│       └── contact.js        # Contact form handling
└── backend/
    ├── pom.xml
    └── src/main/
        ├── resources/application.properties
        └── java/com/hobbyverse/
            ├── HobbyVerseApplication.java
            ├── config/       # WebConfig (static + CORS), DataSeeder
            ├── controller/   # Hobby, Guide, Experience, Roadmap, Contact, Stats
            ├── dto/          # Request/response records
            ├── exception/    # GlobalExceptionHandler + custom exceptions
            ├── mapper/       # Entity → DTO mapping
            ├── model/        # JPA entities
            ├── repository/   # Spring Data repositories
            └── service/      # Business logic
```

Each backend class has a single responsibility (entity, repository, service, controller, DTO, mapper, config, exception handler); each frontend page has its own HTML, CSS and JS file, with only genuinely shared code placed in the common CSS/JS modules.

## Requirements

- Java 21 (JDK)
- Maven 3.9+ (or use the Maven wrapper of your IDE)
- A modern browser

## Running the Project

From the repository root:

```powershell
cd backend
mvn spring-boot:run
```

Then open **http://localhost:8080**.

The Spring Boot app:

1. starts the REST API on port `8080`,
2. creates/updates the H2 database file at `backend/data/hobbyverse.mv.db`,
3. seeds 7 hobbies, their guides, roadmap milestones and 14 sample experiences on first start (skipped if data already exists),
4. serves the `frontend/` folder at `/` (the frontend directory is configured with `hobbyverse.frontend-dir=../frontend`).

To build a runnable jar instead:

```powershell
cd backend
mvn clean package
java -jar target/hobbyverse-backend-1.0.0.jar
```

If port `8080` is already in use, pick another port:

```powershell
java -jar target/hobbyverse-backend-1.0.0.jar --server.port=8081
```

and open **http://localhost:8081**. The frontend calls the API on the same origin (`/api`), so it works on any port the backend is started on. You can also override the API base manually by setting `window.HOBBYVERSE_API_BASE = 'http://localhost:8080/api'` before loading `js/api.js`.

> Run the backend from the `backend/` directory (or pass `-Dhobbyverse.frontend-dir=...`) so the relative paths for the frontend and H2 database resolve correctly.

You can also open the frontend HTML files with a separate static server such as VS Code Live Server. In that case `api.js` tries the same-origin `/api` first and automatically falls back to `http://localhost:8080/api`; CORS is enabled for `/api/**`.

## API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/hobbies` | List all hobbies |
| GET | `/api/hobbies/{id}` | Hobby detail with guide, experiences and related hobbies |
| GET | `/api/guides` | All guides |
| GET | `/api/guides/{hobbyId}` | One guide |
| GET | `/api/experiences?hobby={id}` | All experiences, optionally filtered by hobby |
| POST | `/api/experiences` | Create an experience |
| GET | `/api/roadmaps/summary` | Progress summary across all hobbies (uses `X-Client-Id`) |
| GET | `/api/roadmaps/{hobbyId}` | Roadmap with completion state (uses `X-Client-Id`) |
| PUT | `/api/roadmaps/{hobbyId}/milestones/{index}` | Toggle a milestone `{ "completed": true }` (requires `X-Client-Id`) |
| POST | `/api/contact` | Store a contact message |
| GET | `/api/stats` | Live counts for the home/about pages |

`X-Client-Id` is an anonymous ID generated in the browser (`localStorage`) and sent as a header for roadmap requests. The backend validates it (`[A-Za-z0-9_-]{8,72}`) and stores progress per client per hobby.

Example requests:

```powershell
# List hobbies
Invoke-RestMethod http://localhost:8080/api/hobbies

# Create an experience
Invoke-RestMethod -Method Post http://localhost:8080/api/experiences `
  -ContentType 'application/json' `
  -Body '{"name":"Aarav","city":"Pune","hobbyId":"hiking","rating":5,"story":"First trek done!","tip":"Start early."}'

# Toggle a milestone
Invoke-RestMethod -Method Put http://localhost:8080/api/roadmaps/hiking/milestones/0 `
  -Headers @{ 'X-Client-Id' = 'demo-client-0001' } `
  -ContentType 'application/json' `
  -Body '{"completed":true}'
```

Validation errors return HTTP 400 with a JSON body containing `message` and `details`; missing resources return 404.

## Database

- Embedded **H2** file database at `./data/hobbyverse` (relative to `backend/`).
- Schema is generated/updated by Hibernate (`spring.jpa.hibernate.ddl-auto=update`).
- H2 console (optional): **http://localhost:8080/h2-console** — JDBC URL `jdbc:h2:file:./data/hobbyverse`, user `sa`, empty password.
- Delete `backend/data/` to reset the database; seed data is re-created on the next start.
- Seed data lives in `backend/src/main/java/com/hobbyverse/config/DataSeeder.java` (7 hobbies: Hiking, Swimming, Travelling, Skydiving, Climbing, Skating, Surfing).

## Tech Stack

- **Frontend:** HTML5, modern CSS (custom properties, grid, sticky/scroll-driven effects, `@property` animated conic border, `clamp()` typography), vanilla ES5-compatible JavaScript (no bundler, no framework), inline SVG icons, Canvas 2D hero animation, `fetch`, `localStorage`, `IntersectionObserver`.
- **Backend:** Java 21, Spring Boot 3.4.1 (Web, Data JPA, Validation), Hibernate, H2, Maven, Bean Validation (`jakarta.validation`), centralized exception handling.
