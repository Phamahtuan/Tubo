import type { Route } from "./+types/home";
import WorkspaceName from "~/workspace/workspace";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Workspace Page" },
    { name: "description", content: "This is the workspace page." },
  ];
}

export default function Workspace() {
  return <WorkspaceName />;
}
