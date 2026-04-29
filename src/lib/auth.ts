import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";

export type Role = "student" | "instructor" | "admin";

export async function requireSession() {
  const { userId, sessionClaims } = await auth();
  if (!userId) {
    return { userId: null, role: null as Role | null, claims: sessionClaims };
  }
  const role = ((sessionClaims?.metadata as { role?: Role } | undefined)?.role ??
    "student") as Role;
  return { userId, role, claims: sessionClaims };
}

export async function getCurrentUser() {
  const user = await currentUser();
  if (!user) return null;
  const role = ((user.publicMetadata as { role?: Role } | undefined)?.role ??
    "student") as Role;
  return {
    id: user.id,
    email: user.primaryEmailAddress?.emailAddress ?? null,
    displayName: user.firstName
      ? `${user.firstName} ${user.lastName ?? ""}`.trim()
      : user.username ?? null,
    avatarUrl: user.imageUrl,
    role,
  };
}

export function isAdmin(role: Role | null): boolean {
  return role === "admin";
}

export function isInstructor(role: Role | null): boolean {
  return role === "instructor" || role === "admin";
}
