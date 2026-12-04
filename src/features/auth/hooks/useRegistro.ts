"use client";

import { useMutation } from "@tanstack/react-query";
import { registrar } from "../api/auth.api";
import type { RegistroFormulario } from "../schemas/auth.schemas";

/**
 * Crea la cuenta. El formulario tiene campos que el backend no recibe
 * (confirmarPassword, aceptaTerminos), así que aquí se arma solo lo que se envía.
 */
export function useRegistro() {
  return useMutation({
    mutationFn: (datos: RegistroFormulario) =>
      registrar({
        // CONFIRMAR con backend: la tabla usuarios solo tiene "nombre"; se envía nombre + apellidos juntos.
        nombre: `${datos.nombre} ${datos.apellidos}`.trim(),
        email: datos.email,
        password: datos.password,
      }),
  });
}
