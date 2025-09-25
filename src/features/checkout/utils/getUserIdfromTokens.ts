import {jwtDecode} from "jwt-decode";

interface TokenPayload {
  user_id: string | number; // adjust key to match your token payload
}

export const getUserIdFromToken = (): string | number | null => {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;
  try {
    const decoded = jwtDecode<TokenPayload>(token);
    return decoded.user_id;
  } catch (err) {
    // console.error("Failed to decode token", err);
    return null;
  }
};
