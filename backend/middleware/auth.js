import { requireAuth, getAuth } from "@clerk/express";

// Middleware to require authentication
export { requireAuth };

// Middleware to get auth info (use this to access user data in controllers)
export { getAuth };

// Clerk 2 removed property access on `req.auth` (it is now a function), so read
// the user id through getAuth(). The fallback keeps the /duels/create-test debug
// route working, which assigns a plain object to req.auth.
export const getUserId = (req) =>
  typeof req.auth === "function" ? getAuth(req).userId : req.auth?.userId;
