import "server-only";
import { apiRequest } from "../api";
import { Moderator } from "../models/moderator";

export async function login(credential: string): Promise<string> {
  const response = await apiRequest<{ token: string }>(
    "/auth/oauth",
    "POST",
    { token: credential, provider: "google" },
    "application/json",
    false,
  );
  if (!response.data?.token) {
    throw new Error("El login no devolvió un token");
  }
  return response.data.token;
}

export async function getModerator(): Promise<Moderator> {
  const response = await apiRequest<Moderator>("/admin/me");
  if (!response.data) {
    throw new Error("GET /admin/me no devolvió el moderador");
  }
  return response.data;
}
