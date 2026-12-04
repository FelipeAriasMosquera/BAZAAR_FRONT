import { cliente } from "@/shared/api/cliente";
import type { LoginRequest, LoginResponse } from "../types/auth.types";

import type { RegistroRequest, UsuarioRegistrado } from "../types/auth.types";

export const login = (datos: LoginRequest) =>
  cliente.post<LoginResponse>("/api/usuarios/login", datos).then((r) => r.data);

export async function registrar(datos: RegistroRequest): Promise<UsuarioRegistrado> {
  const { data } = await cliente.post<UsuarioRegistrado>("/api/usuarios/registro", datos);
  return data;
}