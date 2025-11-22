import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const remindersRouter = createTRPCRouter({
  /** Saves the reminders to the reminders.json file */
  save: publicProcedure
    .input(
      z
        .object({
          reminders: z.array(z.string()),
        })
        .default({ reminders: [] }),
    )
    .mutation(async ({ input }) => {
      try {
        const rootDirectory = path.resolve(process.cwd());
        const fileName = "reminders.json";
        const filePath = path.join(rootDirectory, fileName);

        // Read existing reminders if file exists
        let existingReminders: string[] = [];
        try {
          const data = await fs.readFile(filePath, "utf-8");
          existingReminders = JSON.parse(data) as string[];
        } catch {
          // If file does not exist yet
          existingReminders = [];
        }

        // Merge new reminders with existing, avoiding duplicates
        const mergedReminders = Array.from(
          new Set([...existingReminders, ...input.reminders]),
        );

        // Write back to file
        await fs.writeFile(
          filePath,
          JSON.stringify(mergedReminders, null, 2),
          "utf-8",
        );

        return mergedReminders;
      } catch (error) {
        console.error("Failed to save reminders:", error);
      }
    }),
});
