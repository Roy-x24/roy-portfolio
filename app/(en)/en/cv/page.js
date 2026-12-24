import Resume from "../../../components/Resume";
import { buildMetadata } from "../../../data/metadata";
import { cvPaths } from "../../../data/routes";

export const metadata = buildMetadata("en", { paths: cvPaths, title: "Résumé" });

export default function Page() {
  return <Resume lang="en" />;
}
