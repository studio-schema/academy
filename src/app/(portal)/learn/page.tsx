import { redirect } from "next/navigation";

export default function LearnIndex() {
  // Default to the flagship for now.
  redirect("/learn/claude-code");
}
