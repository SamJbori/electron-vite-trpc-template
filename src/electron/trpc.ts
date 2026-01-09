import { initTRPC } from "@trpc/server";
import { ipcMain } from "electron";
import { customers } from "./routers/customers.js";
const t = initTRPC.create();
export const publicProcedure = t.procedure;

export const appRouter = t.router({
  customers: customers(publicProcedure),
});

const createCaller = t.createCallerFactory(appRouter);
const caller = createCaller({});

export function registerTrpcIpcListener() {
  ipcMain.removeHandler("trpc");

  ipcMain.handle("trpc", async (_, payload: TrpcEvent) => {
    const req = JSON.parse(payload.data) as {
      method?: string;
      input?: string;
      body?: string;
    };

    const path = payload.procedureName.split(".");

    const data = JSON.parse((req.method === "POST" ? req.body : req.input)!);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const procedureFn = path.reduce<any>((acc, key) => {
      if (acc == null) return undefined;
      return acc[key];
    }, caller);

    if (typeof procedureFn !== "function") {
      throw new Error(`tRPC procedure not found: ${payload.procedureName}`);
    }

    return procedureFn(data);
  });
}
