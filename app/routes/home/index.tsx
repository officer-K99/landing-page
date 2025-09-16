import type { Route } from "./+types/index";
import Hero from "~/components/Hero";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly Dev App | Welcome" },
    { name: "description", content: "custom website" },
  ];
}

export default function HomePage() {
  return <section>Home page</section>;
}
