import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly Dev App | Welcome" },
    { name: "description", content: "custom website" },
  ];
}

export default function HomePage() {
  console.log("first");
  return <section>my app</section>;
}
