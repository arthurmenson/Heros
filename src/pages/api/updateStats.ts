import fs from "fs";
import path from "path";
import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const filePath = path.join(process.cwd(), "public", "mockStats.json");

  try {
    let stats = [];
    if (fs.existsSync(filePath)) {
      stats = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    }

    const { title, number } = req.body;
    if (!title || typeof number !== "number") {
      return res.status(400).json({ message: "Invalid body format. Expected a title and a number." });
    }

    const now = new Date();
    let statExists = false;
    const updatedStats = stats.map((stat: { title: string; number: number; lastUpdated: string }) => {
      if (stat.title === title) {
        statExists = true;
        const lastUpdated = new Date(stat.lastUpdated);
        const oneDay = 24 * 60 * 60 * 1000;
        if (now.getTime() - lastUpdated.getTime() > oneDay) {
          return {
            ...stat,
            number: number + Math.floor(Math.random() * 10), // Regenerate mock number
            lastUpdated: now.toISOString(),
          };
        }
        return {
          ...stat,
          number: stat.number + Math.floor(Math.random() * 10),
          lastUpdated: now.toISOString(),
        };
      }
      return stat;
    });

    if (!statExists) {
      updatedStats.push({ title, number, lastUpdated: now.toISOString() });
    }

    fs.writeFileSync(filePath, JSON.stringify(updatedStats, null, 2));

    res.status(200).json({ message: "Stat updated successfully", updatedStats });
  } catch (error) {
    res.status(500).json({ message: "Failed to update stat", error: error.message });
  }
}