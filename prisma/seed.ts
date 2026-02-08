import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...\n");

  // ── Create users ──
  const password = await hash("password123", 12);

  const lafia = await prisma.user.upsert({
    where: { email: "adambagrilafia@gmail.com" },
    update: {},
    create: {
      name: "Lafia Adam",
      email: "adambagrilafia@gmail.com",
      hashedPassword: password,
      color: "#E8A87C",
      role: "Frontend Dev",
      status: "online",
    },
  });

  const amina = await prisma.user.upsert({
    where: { email: "amina@teamflow.dev" },
    update: {},
    create: {
      name: "Amina Yusuf",
      email: "amina@teamflow.dev",
      hashedPassword: password,
      color: "#85CDCA",
      role: "UI Designer",
      status: "online",
    },
  });

  const kofi = await prisma.user.upsert({
    where: { email: "kofi@teamflow.dev" },
    update: {},
    create: {
      name: "Kofi Mensah",
      email: "kofi@teamflow.dev",
      hashedPassword: password,
      color: "#D4A5A5",
      role: "Backend Dev",
      status: "away",
    },
  });

  const fatima = await prisma.user.upsert({
    where: { email: "fatima@teamflow.dev" },
    update: {},
    create: {
      name: "Fatima Diallo",
      email: "fatima@teamflow.dev",
      hashedPassword: password,
      color: "#C9B1FF",
      role: "PM",
      status: "offline",
    },
  });

  const ibrahim = await prisma.user.upsert({
    where: { email: "ibrahim@teamflow.dev" },
    update: {},
    create: {
      name: "Ibrahim Sow",
      email: "ibrahim@teamflow.dev",
      hashedPassword: password,
      color: "#F6C9A0",
      role: "DevOps",
      status: "online",
    },
  });

  console.log("✅ Users created");

  // ── Create tasks ──
  const tasks = [
    { title: "Design system tokens", column: "backlog", priority: "medium", tags: ["design"], assigneeId: amina.id, creatorId: fatima.id, position: 0 },
    { title: "API error handling", column: "backlog", priority: "low", tags: ["backend"], assigneeId: kofi.id, creatorId: fatima.id, position: 1 },
    { title: "Dashboard layout", column: "inProgress", priority: "high", tags: ["frontend"], assigneeId: lafia.id, creatorId: fatima.id, position: 0 },
    { title: "User auth flow", column: "inProgress", priority: "high", tags: ["backend", "auth"], assigneeId: kofi.id, creatorId: fatima.id, position: 1 },
    { title: "Onboarding screens", column: "review", priority: "medium", tags: ["design", "ux"], assigneeId: amina.id, creatorId: fatima.id, position: 0 },
    { title: "CI/CD pipeline", column: "done", priority: "high", tags: ["devops"], assigneeId: ibrahim.id, creatorId: fatima.id, position: 0 },
    { title: "Project kickoff", column: "done", priority: "low", tags: ["planning"], assigneeId: fatima.id, creatorId: fatima.id, position: 1 },
  ];

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }
  console.log("✅ Tasks created");

  // ── Create notes ──
  const notes = [
    { title: "Sprint 3 Planning", content: "Focus on auth flow and dashboard. Ship by Feb 14.\n\n- Auth: Kofi\n- Dashboard: Lafia\n- Design review: Amina", emoji: "📋", authorId: fatima.id },
    { title: "Design Principles", content: "1. Clarity over cleverness\n2. Consistent spacing (4px grid)\n3. Minimal color palette\n4. Typography hierarchy", emoji: "🎨", authorId: amina.id },
    { title: "API Endpoints", content: "/api/users — GET, POST\n/api/tasks — GET, POST, PUT, DELETE\n/api/notes — GET, POST, PUT\n/api/calendar — GET", emoji: "🔗", authorId: kofi.id },
    { title: "Meeting Notes — Feb 3", content: "Discussed timeline and milestones.\nNext sync: Feb 10.\nAction items assigned in tasks.", emoji: "📝", authorId: fatima.id },
  ];

  for (const note of notes) {
    await prisma.note.create({ data: note });
  }
  console.log("✅ Notes created");

  // ── Create events ──
  const events = [
    { title: "Sprint Review", date: new Date("2026-02-07"), time: "10:00", color: "#E8A87C", creatorId: fatima.id },
    { title: "Design Sync", date: new Date("2026-02-09"), time: "14:00", color: "#85CDCA", creatorId: amina.id },
    { title: "Deploy v1.2", date: new Date("2026-02-10"), time: "09:00", color: "#C9B1FF", creatorId: ibrahim.id },
    { title: "Team Standup", date: new Date("2026-02-11"), time: "09:30", color: "#D4A5A5", creatorId: fatima.id },
    { title: "Sprint Planning", date: new Date("2026-02-14"), time: "10:00", color: "#F6C9A0", creatorId: fatima.id },
    { title: "1:1 with Fatima", date: new Date("2026-02-12"), time: "15:00", color: "#C9B1FF", creatorId: fatima.id },
    { title: "Code Review", date: new Date("2026-02-13"), time: "11:00", color: "#85CDCA", creatorId: kofi.id },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }
  console.log("✅ Events created");

  console.log("\n🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
