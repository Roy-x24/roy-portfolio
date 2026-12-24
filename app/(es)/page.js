import HomePage from "../components/HomePage";
import { buildMetadata } from "../data/metadata";

export const metadata = buildMetadata("es");

export default function Page() {
  return <HomePage lang="es" />;
}
