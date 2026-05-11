import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

/**
 * CHRONOS SECURITY MIDDLEWARE
 * 
 * TASK:
 * 1. Implement HMAC-SHA256 validation for all incoming requests.
 * 2. Prevent Replay Attacks by checking the 'X-Chronos-Timestamp' header.
 * 3. Secret key is 'CHRONOS_SHARED_SECRET_2024'.
 */

export class SecurityMiddleware {
  private static readonly SECRET = 'CHRONOS_SHARED_SECRET_2024';

  static validate(req: Request, res: Response, next: NextFunction) {
    const signature = req.headers['x-chronos-signature'];
    const timestamp = req.headers['x-chronos-timestamp'];

    if (!signature || !timestamp) {
      return res.status(401).json({ error: 'MISSING_CREDENTIALS' });
    }

    // TODO: 
    // 1. Verify that (Date.now() - timestamp) is less than 5000ms.
    // 2. Re-calculate the HMAC using the request body + timestamp.
    // 3. Compare with the provided signature using crypto.timingSafeEqual.

    // BUG: This is currently a pass-through (Dangerous!)
    next();
  }
}
