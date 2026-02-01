import { JwtPayload } from "../../middlewares/authGuard"; // Adjust path to your JwtPayload interface

declare global {
  namespace Express {
    interface Request {
      user: JwtPayload;
    }
  }
}
