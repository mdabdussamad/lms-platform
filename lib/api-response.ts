// lib/api-response.ts
export function successResponse(data: any, status = 200) {
  return Response.json({ success: true, data }, { status });
}

export function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

export function notFoundResponse(entity = "Resource") {
  return errorResponse(`${entity} not found`, 404);
}

export function unauthorizedResponse() {
  return errorResponse("Unauthorized", 401);
}

export function serverErrorResponse(error: any) {
  console.error("API Error:", error);
  return errorResponse("Internal Server Error", 500);
}
