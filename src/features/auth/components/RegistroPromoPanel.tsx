import Image from "next/image";
import { Heart, Sparkles } from "lucide-react";

/** Panel decorativo del registro. Solo se ve en pantallas grandes. */
export function RegistroPromoPanel() {
  return (
    <aside className="hidden flex-col rounded-3xl bg-primary-dark p-8 text-text-lavender lg:flex">
      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-text-lavender/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
        <span className="size-1.5 rounded-full bg-live" aria-hidden="true" />
        Compras y subastas, a tu manera
      </span>

      <h2 className="mt-6 font-display text-5xl font-extrabold leading-[1.05]">
        Todo empieza con un hallazgo.
      </h2>
      <p className="mt-4 max-w-sm text-sm text-text-lavender/80">
        Crea tu cuenta y encuentra eso que no sabías que estabas buscando.
      </p>

      <div className="relative mt-8 aspect-4/3 overflow-hidden rounded-2xl bg-dark">
        {/* CONFIRMAR: ruta de la imagen en /public (la misma del panel del login si es la misma). */}
        <Image
          src="/registro-promo.png"
          alt="Un control de videojuegos, un reloj inteligente y unas zapatillas con luces moradas"
          fill
          sizes="(min-width: 1024px) 40vw, 0px"
          className="object-cover"
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-dark/70 px-3 py-1.5 text-xs font-medium">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Lo extraordinario está aquí
        </span>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-text-lavender/10 p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-text-lavender/10">
          <Heart className="size-5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display font-bold">
            Una cuenta. Muchas posibilidades.
          </p>
          <p className="text-xs text-text-lavender/80">
            Guarda favoritos, compra y participa en subastas.
          </p>
        </div>
      </div>
    </aside>
  );
}
