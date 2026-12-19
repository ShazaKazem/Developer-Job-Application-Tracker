# Bonus 2 – Custom Hooks & URL State

## Custom hooks (frontend/src/hooks/)
- `useDebounce.js` – delays updating a value until the user stops typing. Used for the search box in My Applications.
- `useFetch.js` – fetches data with AbortController (cancels on unmount) and automatic retry on network/5xx errors. Used in My Applications and Edit Application.

## URL state (useSearchParams)
File: `frontend/src/pages/user/MyApplications.jsx`
Search (`q`), stage filter (`stage`), sorting (`sort`) and pagination (`page`) are stored in the URL.

## How to test
1. Open My Applications, type a search, pick a stage, sort, and go to page 2.
2. Notice the URL now has `?q=...&stage=...&sort=...&page=2`.
3. Refresh the page – the same search, filter, sort and page are restored.
4. Copy the URL into a new tab – the same filtered view opens.

## Bonus 3 (shared) – Optimistic UI
File: `frontend/src/pages/user/MyApplications.jsx`
Add, Edit and Delete update the list immediately. If the API fails, the change is rolled back and an error toast is shown.
To test: stop the mock API (`npm run server`), then add or delete an application. It appears or disappears, then returns to its old state with an error message.