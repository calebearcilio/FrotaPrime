import type { TokenPayload } from "@frota-prime/contracts";

declare global {
  namespace Express {
    export interface Request {
      user: TokenPayload;
    }
  }
}
