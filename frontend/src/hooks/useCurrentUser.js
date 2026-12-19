// import { useAuth } from "../context/AuthContext";

/**
 * Returns the logged-in user ({ id, ... }).
 * TEMPORARY: returns a fake user until AuthContext is finished.
 * When it is ready: delete the "TEMPORARY" line and un-comment
 * the import above plus the two commented lines below.
 */
export default function useCurrentUser() {
  return { id: 1 }; // TEMPORARY

  // const { user } = useAuth();
  // return user;
}