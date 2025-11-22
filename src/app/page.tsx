import { api } from "~/trpc/server";

export default async function Home() {
  await api.reminders.save();
  return <button>click</button>;
}
