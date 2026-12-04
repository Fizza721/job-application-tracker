import { Suspense } from "react";

import { getSession } from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { Board } from "@/lib/models";
import { redirect } from "next/navigation";
import KanbanBoard from "@/components/kanban-board";

async function getBoard(userId: string) {
  await connectDB();

  const boardDoc = await Board.findOne({
    userId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  console.log("BOARD FOUND:", !!boardDoc);

  if (!boardDoc) return null;

  console.log("BOARD USER ID:", boardDoc.userId);
  console.log("BOARD NAME:", boardDoc.name);

  return JSON.parse(JSON.stringify(boardDoc));
}

async function DashboardPage() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/sign-in");
  }

  console.log("LOGGED-IN USER ID:", session.user.id);
  console.log("SEED USER ID:", "6af3d74593200bf33362ecbe");

  const board = await getBoard(session.user.id);

  return (
    <div className="main-h-screen bg-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">Job Hunt</h1>
          <p className="text-gray-600">Track your job application</p>
        </div>

        <KanbanBoard board={board} userId={session.user.id} />
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div>Loading dashboard...</div>}>
      <DashboardPage />
    </Suspense>
  );
}
