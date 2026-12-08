import session from "express-session"

//express session module
declare module "express-session" {
  interface SessionData {
    userId: number;
  }
}