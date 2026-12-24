import HomePage from "../../components/HomePage";
import { buildMetadata } from "../../data/metadata";

export const metadata = buildMetadata("en");

export default function Page() {
  return <HomePage lang="en" />;
}
