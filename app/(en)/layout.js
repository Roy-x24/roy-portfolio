import RootShell, { viewport } from "../components/RootShell";

export { viewport };

export default function Layout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
