import jwt from "jsonwebtoken";
export default function authService() {
  const getUserFromRequest = (req) => {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      const decoded = jwt.decode(token, process.env.authKey);
      return decoded;
    } catch (err) {
      throw err;
    }
  };
  return {
    getUserFromRequest,
  };
}
