import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly Dev App" },
    { name: "description", content: "custom website" },
  ];
}

export default function Home() {
  return <>my app</>;
}
