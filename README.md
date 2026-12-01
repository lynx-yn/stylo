# Stylo - Fashion Store (React)

A simple fashion e-commerce site built with the same methods used in the rBuilder project.

## Run
```
npm install
npm run server     # terminal 1 : json-server on http://localhost:3000 (uses db.json)
npm run dev        # terminal 2 : React app
```

## Tech used
React 19 (Vite), react-router-dom, Bootstrap (CDN), MUI, react-icons, react-toastify, axios, chart.js, json-server

## Pages
Home, Products (search + category filter + pagination), ProductView (useParams), Cart, Wishlist, Checkout (MUI Stepper), Orders (Pie chart in modal), Page not found

## Folder structure
- `src/api` - axiosInstance (baseURL + interceptors) and axiosService
- `src/service/apiService.js` - all API calls
- `src/Pages`, `src/Components`, `src/assets` (categories.json)

## Deploy note
Product images use picsum.photos placeholders in `db.json`. Replace the `image` urls with real fashion photos.
To deploy, host db.json on a json-server (like Render) and change `baseURL` in `src/api/axiosInstance.js`.
