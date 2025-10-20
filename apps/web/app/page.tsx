import { prisma } from "@repo/db";
export default async function Page() {
  const user = await prisma.user.findFirst();
  return <div className="text-white">{user?.username ?? "User not found"}</div>;
}
