"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { mensajeDeError } from "@/shared/api/errores";
import { Button } from "@/shared/components/ui/Button";
import { FormField } from "@/shared/components/ui/FormField";
import { Input } from "@/shared/components/ui/Input";
import { InputPassword } from "@/shared/components/ui/InputPassword";
import {
  registroSchema,
  type RegistroFormulario,
} from "../schemas/auth.schemas";
import { useLogin } from "../hooks/useLogin";
import { useRegistro } from "../hooks/useRegistro";

export function RegistroForm() {
  const router = useRouter();
  const registro = useRegistro();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistroFormulario>({
    resolver: zodResolver(registroSchema),
    defaultValues: { aceptaTerminos: false },
  });

  const enviar = (datos: RegistroFormulario) => {
    registro.mutate(datos, {
      // Cuenta creada: se inicia sesión con los mismos datos para no pedirlos otra vez.
      onSuccess: () =>
        login.mutate(
          { email: datos.email, password: datos.password },
          { onSuccess: () => router.push("/") },
        ),
    });
  };

  const cargando = registro.isPending || login.isPending;

  return (
    <div className="w-full max-w-md">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        Únete a Bazaar
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-text">
        Tu próximo hallazgo empieza aquí
      </h1>
      <p className="mt-2 text-sm text-text-secondary">
        Crea tu cuenta gratis. Solo te llevará un momento.
      </p>

      <form
        onSubmit={handleSubmit(enviar)}
        noValidate
        className="mt-8 flex flex-col gap-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="nombre"
            etiqueta="Nombre"
            error={errors.nombre?.message}
          >
            <Input
              id="nombre"
              autoComplete="given-name"
              placeholder="Tu nombre"
              invalido={!!errors.nombre}
              {...register("nombre")}
            />
          </FormField>

          <FormField
            id="apellidos"
            etiqueta="Apellidos"
            error={errors.apellidos?.message}
          >
            <Input
              id="apellidos"
              autoComplete="family-name"
              placeholder="Tus apellidos"
              invalido={!!errors.apellidos}
              {...register("apellidos")}
            />
          </FormField>
        </div>

        <FormField
          id="email"
          etiqueta="Correo electrónico"
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            invalido={!!errors.email}
            {...register("email")}
          />
        </FormField>

        <FormField
          id="password"
          etiqueta="Contraseña"
          error={errors.password?.message}
        >
          <InputPassword
            id="password"
            autoComplete="new-password"
            placeholder="Crea una contraseña"
            invalido={!!errors.password}
            {...register("password")}
          />
          <p className="text-xs text-text-secondary">
            Usa al menos 8 caracteres, una mayúscula y un número.
          </p>
        </FormField>

        <FormField
          id="confirmarPassword"
          etiqueta="Confirmar contraseña"
          error={errors.confirmarPassword?.message}
        >
          <InputPassword
            id="confirmarPassword"
            autoComplete="new-password"
            placeholder="Repite tu contraseña"
            invalido={!!errors.confirmarPassword}
            {...register("confirmarPassword")}
          />
        </FormField>

        <div>
          <label className="flex items-start gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 rounded border-border accent-primary"
              aria-invalid={!!errors.aceptaTerminos}
              {...register("aceptaTerminos")}
            />
            <span>
              He leído y acepto los{" "}
              <Link
                href="/terminos"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Términos y condiciones
              </Link>{" "}
              y la{" "}
              <Link
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                Política de privacidad
              </Link>{" "}
              de BAZAAR.
            </span>
          </label>
          {errors.aceptaTerminos && (
            <p role="alert" className="mt-2 text-xs text-live">
              {errors.aceptaTerminos.message}
            </p>
          )}
        </div>

        {registro.error && (
          <p
            role="alert"
            className="rounded-xl bg-red-soft px-4 py-3 text-sm text-live"
          >
            {mensajeDeError(registro.error)}
          </p>
        )}

        {login.error && (
          <p
            role="alert"
            className="rounded-xl bg-red-soft px-4 py-3 text-sm text-live"
          >
            Tu cuenta se creó, pero no pudimos iniciar sesión automáticamente.{" "}
            <Link href="/login" className="font-semibold underline">
              Inicia sesión aquí
            </Link>
            .
          </p>
        )}

        <Button type="submit" tamano="lg" ancho="completo" cargando={cargando}>
          {cargando ? (
            "Creando tu cuenta..."
          ) : (
            <>
              Crear mi cuenta
              <ArrowRight className="size-4" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-6 rounded-xl bg-lavender-soft/50 px-4 py-4 text-center text-sm text-text-secondary">
        ¿Ya tienes una cuenta?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
