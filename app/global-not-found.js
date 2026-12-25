import Link from "next/link";
import Bus from "./components/art/Bus";
import City from "./components/art/City";
import RootShell from "./components/RootShell";

export const metadata = { title: "404 | Roy Barrera", robots: { index: false } };

// Sin idioma conocido: el mensaje va en los dos
export default function NotFound() {
  return (
    <RootShell lang="es">
      <main className="band-sky sky flex min-h-svh flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-[1240px] px-5 pb-10 pt-12 sm:px-8 md:pt-16">
          <h1 className="title text-5xl md:text-7xl">Esta parada no existe</h1>
          <p lang="en" className="title mt-3 text-3xl md:text-4xl">This stop doesn&apos;t exist</p>
          <p className="mt-5 text-lg font-medium">
            La página no existe o cambió de lugar. <span lang="en">The page doesn&apos;t exist or has moved.</span>
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-solid">Volver al inicio</Link>
            <Link href="/en" lang="en" className="btn">Back to home</Link>
          </div>
        </div>
        <div className="relative mt-auto pb-6">
          <div className="absolute inset-x-0 -top-28 bottom-20"><City /></div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 border-t-[6px] border-[var(--kerb)] bg-[var(--road)]" />
          <div className="bus-arrive relative mx-auto w-[min(92%,34rem)]">
            <Bus kind="short" name="404" route="Fuera de servicio" />
          </div>
        </div>
      </main>
    </RootShell>
  );
}
