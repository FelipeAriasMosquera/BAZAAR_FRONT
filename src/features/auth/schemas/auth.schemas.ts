import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Escribe un correo válido"),
  password: z.string().min(1, "Escribe tu contraseña"),
});

export type LoginFormulario = z.infer<typeof loginSchema>;
export const registroSchema = z
  .object({
    nombre: z.string().trim().min(2, "Ingresa tu nombre").max(60, "Máximo 60 caracteres"),
    apellidos: z.string().trim().min(2, "Ingresa tus apellidos").max(60, "Máximo 60 caracteres"),
    email: z.string().trim().min(1, "Ingresa tu correo").email("Ingresa un correo válido"),
    // CONFIRMAR con backend: copiar aquí las reglas de contraseña que valide el backend.
    password: z
      .string()
      .min(8, "Usa al menos 8 caracteres")
      .regex(/[A-Z]/, "Incluye al menos una mayúscula")
      .regex(/[0-9]/, "Incluye al menos un número"),
    confirmarPassword: z.string().min(1, "Repite tu contraseña"),
    aceptaTerminos: z
      .boolean()
      .refine((v) => v, "Debes aceptar los términos y la política de privacidad"),
  })
  .refine((d) => d.password === d.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"],
  });

export type RegistroFormulario = z.infer<typeof registroSchema>;