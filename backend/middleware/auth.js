import { requireAuth, getAuth } from "@clerk/express";

// Middleware to require authentication
export { requireAuth };

// Middleware to get auth info (use this to access user data in controllers)
export { getAuth };

// Clerk 2 removed property access on `req.auth` (it is now a function), so read
// the user id through getAuth().
export const getUserId = (req) => getAuth(req).userId;
