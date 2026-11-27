import config from "config";
import mongoose, { type ConnectOptions } from "mongoose";

const protocol = config.get<string>("dbProtocol");
const name = config.get<string>("dbName");
const host = config.get<string>("dbHost");
const hostParams = config.get<string>("dbHostParams");
const port = config.get<number>("dbPort");
const user = config.get<string>("dbUser");
const password = config.get<string>("dbPassword");

export function getDBUri() {
  return `${protocol}://${host}${port ? `:${port}` : ""}${hostParams ? `${hostParams}` : ""}`;
}

export async function dbConnect() {
  mongoose.set("strictQuery", false);
  return mongoose.connect(getDBUri(), {
    noDelay: true,
    autoCreate: true,
    autoIndex: true,
    dbName: name,
    user: user || undefined,
    pass: password || undefined,
  } as ConnectOptions);
}
