"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "../auth/auth";
import connectDB from "../db";
import { Board, Column, JobApplication } from "../models";

export async function deleteColumnAction(columnId: string) {
  const session = await getSession();

  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  await connectDB();

  // Verify that the board belongs to the current user
  const column = await Column.findById(columnId);

  if (!column) {
    return { error: "Column not found" };
  }

  const board = await Board.findOne({
    _id: column.boardId,
    userId: session.user.id,
  });

  if (!board) {
    return { error: "Unauthorized" };
  }

  // Prevent deleting a column that still contains jobs
  const jobsExist = await JobApplication.exists({ columnId });

  if (jobsExist) {
    return { error: "Move or delete the jobs in this column first" };
  }

  await Column.deleteOne({ _id: columnId });

  revalidatePath("/dashboard");

  return { success: true };
}
