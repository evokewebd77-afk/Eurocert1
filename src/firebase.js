/** One Firebase app for the whole app — re-use `firebaseClient` so `initializeApp` runs only once. */
export { auth, db, storage } from './lib/firebaseClient.js'
export { default } from './lib/firebaseClient.js'
