import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding communities...");
  const communities = [
    { slug: "prayer-room", icon: "🙏", name: "Prayer Room", description: "Share requests, pray for each other" },
    { slug: "study-circle", icon: "📚", name: "Study Circle", description: "Focus sessions & study support" },
    { slug: "mental-wellness", icon: "🧠", name: "Mental Wellness", description: "Honest conversation about mental health" },
    { slug: "music", icon: "🎵", name: "Music", description: "What are you listening to?" },
    { slug: "gaming", icon: "🎮", name: "Gaming", description: "Talk games, find teammates" },
    { slug: "general-hangout", icon: "💬", name: "General Hangout", description: "Just talk, no agenda" },
    { slug: "relationships", icon: "💛", name: "Relationships", description: "Friendship, family, and everything between" },
  ];

  for (const c of communities) {
    await prisma.community.upsert({ where: { slug: c.slug }, create: c, update: c });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
