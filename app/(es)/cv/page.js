import Resume from "../../components/Resume";
import { buildMetadata } from "../../data/metadata";
import { cvPaths } from "../../data/routes";

export const metadata = buildMetadata("es", { paths: cvPaths, title: "Currículum" });

export default function Page() {
  return <Resume lang="es" />;
}
