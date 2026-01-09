import type { publicProcedure } from "../trpc.js";
import z from "zod/v4";

export const customers = (procedure: typeof publicProcedure) => ({
  double: procedure
    .input((arg) => {
      return arg as { value: number };
    })
    .query(({ input }) => ({ double: input.value * 2 })),
  test: procedure
    .input(
      z.object({
        value: z.string(),
      })
    )
    .mutation(({ input }) => {
      console.log("ReaderXNdfgsfgsdfgsfg", input);
      return 12;
    }),
});
