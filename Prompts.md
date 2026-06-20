# AI Debugging Sessions

This file documents the AI debugging and architecture prompt sessions used during the development of the ShopZone SPA and Commodity Price Tracker Module, adhering to the "Learn, Don't Copy" mandate.

## Session 1: React Router Dynamic Hydration

**Prompt:**
"I am building a React SPA using `react-router-dom`. I have a product grid on the `/shop` route and I want users to click a product to see details at `/product/:id`. How do I extract the ID from the URL and fetch the correct data without prop drilling or full page reloads?"

**AI Summary:**
The AI explained the use of the `useParams` hook provided by `react-router-dom`. It showed how to set up dynamic routes `<Route path="/product/:id" element={<ProductView />} />`. Inside the `ProductView` component, it explained extracting the ID using `const { id } = useParams()`, and using a `useEffect` with the `id` as a dependency to fetch the product payload from `https://dummyjson.com/products/${id}`.

**My Implementation:**
I implemented this pattern in `src/pages/ProductView.jsx`. I ensured I use `useParams` to fetch, and added a loading skeleton while the `fetch` awaits the response.

---

## Session 2: Global State Persistence

**Prompt:**
"I have implemented a CartContext in React using the Context API. It works, but when the browser refreshes, the cart state is wiped out. How do I sync this context state with `localStorage` so the data survives a hard refresh?"

**AI Summary:**
The AI explained initializing the `useState` hook with a lazy initial state function that checks `localStorage` first. Then, it demonstrated using a `useEffect` hook that listens to changes in the `cart` state array and automatically writes the stringified array back to `localStorage`.

**My Implementation:**
In `src/context/CartContext.jsx`, I used `localStorage.getItem('cart')` inside the `useState` initialization to hydrate the initial state, and used `useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)); }, [cart]);` to keep the persistent storage synchronized.

---

## Session 3: Concurrent Fetching & Error Handling (Stretch Goal)

**Prompt:**
"I need to build an async function that fetches market data from multiple endpoints in parallel. If one fetch fails, it shouldn't crash the others. Also, each fetch needs a 5-second timeout and a 1-second retry if it fails. What is the best pattern for this in JavaScript?"

**AI Summary:**
The AI suggested using `Promise.allSettled()` to allow parallel execution where failures don't short-circuit the execution. For the timeout, it recommended using `AbortController` wrapped in a custom fetch function that also recurses once on error (with a `setTimeout` delay) to satisfy the retry logic requirement.

**My Implementation:**
I implemented `fetchWithTimeoutAndRetry` in `src/components/CommodityTracker.jsx`, utilizing `AbortController` to handle the 5-second timeout and a recursive try/catch block for the 1-second delay retry. The results are handled by `Promise.allSettled()`, allowing me to categorize `fulfilled` and `rejected` statuses for partial failure handling.
