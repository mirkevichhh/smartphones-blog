# 📱 Smartphones & Youth — Blog on Digital Habits & Healthy Lifestyle

An academic Single-Page Application (SPA) web project exploring the multifaceted impact of smartphones on modern youth. The platform serves as an interactive digital publication highlighting screen-time risks, practical rules for digital hygiene, mindful technology usage, and engaging offline hobbies.

🌐 **Live Demo:** [https://mirkevichhh.github.io/smartphones-blog/](https://mirkevichhh.github.io/smartphones-blog/)

## ✨ Key Features
* **Client-Side SPA Navigation:** Seamless, instant transitions between views, article lists, and individual posts without full page reloads, powered by a custom parameterized hash router.
* **Dynamic Article & Opinion Management:** Users can browse published articles, read full posts, create new entries, edit existing content, and submit visitor opinions/feedback via interactive validated forms.
* **Asynchronous API Integration:** Real-time communication with a backend REST API to fetch, create, update, and persist articles and comments dynamically.
* **Template-Driven Rendering:** Clean separation of data and presentation using Mustache templates to dynamically inject fetched JSON content into the DOM.
* **Google Sign-In Authentication:** Integrated Google authentication flow allowing users to sign in with their accounts and pre-fill author details when interacting with forms.
* **Responsive & Accessible UI:** Designed to provide a smooth, readable experience across desktop, tablet, and mobile viewports.

## 🛠 Technologies Used
* **HTML5** — Semantic markup, structured layout, and embedded Mustache view templates.
* **CSS3** — Custom responsive styling, layout grid/flexbox alignment, typography, and visual hierarchy.
* **JavaScript (ES6+)** — Modular client-side architecture, asynchronous `fetch` API requests, event handling, DOM manipulation, and state/route management.
* **Mustache.js** — Logic-less templating engine for dynamic HTML generation.
* **Google Identity Services** — Client-side user authentication and profile retrieval.

## 📂 Project Structure
* `index.html` — Main entry point containing the core application shell, navigation bar, and Mustache templates.
* `public/css/` — Stylesheets responsible for layout, responsiveness, and component styling.
* `fig/` — Visual assets, illustrations, and media files used across blog posts and UI sections.
* `js/` — Modular JavaScript source files:
  * `index.js` — Application entry point that initializes the router, authentication state, and core event listeners.
  * `routes.js` — Centralized route configuration mapping URL hashes to specific view handlers and templates.
  * `paramHashRouter.js` — Custom hash-based router supporting dynamic URL parameters (such as individual article IDs and pagination).
  * `api.js` — Abstraction layer handling HTTP requests (`GET`, `POST`, `PUT`, `DELETE`) and error handling with the backend server.
  * `articles.js` — Logic for fetching, paginating, rendering, and managing the lifecycle of blog articles.
  * `articleFormsHandler.js` — Form validation, submission handling, and data serialization for creating and editing articles.
  * `addOpinion.js` — Interactive handling and rendering of user feedback and visitor opinions.
  * `google.js` — Integration with Google Sign-In for user authentication and session handling.
  * `mustache.js` — Lightweight template rendering library.

## 👤 Author
**Illia Mirkevych** ([mirkevichhh](https://github.com/mirkevichhh))
