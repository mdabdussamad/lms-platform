export function verifyRole(session: any, allowedRoles: string[]) {
  if (!session || !allowedRoles.includes(session.user.role)) {
    throw new Error("Unauthorized");
  }
}
