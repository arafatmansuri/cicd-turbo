import { prisma } from "@repo/db";
import express, { Request, Response } from "express";
const app = express();

app.get("/", async (req: Request, res: Response) => {
  res.json({ message: "Working" });
});

app.post("/signup", async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await prisma.user.create({
    data: {
      username,
      password,
    },
  });

  res.json({ message: "Signup successfull", id: user.id });
});

app.listen(3000);
