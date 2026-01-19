// lib/api-handler.ts
export async function apiHandler(fn: Function, req: Request, role?: string) {
  try {
    const result = await fn(req);
    return Response.json(result);
  } catch (error: any) {
    console.error(error);
    return Response.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
