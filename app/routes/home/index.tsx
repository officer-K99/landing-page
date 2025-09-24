import type { Route } from "./+types/index";
import FeaturedProjects from "~/components/FeaturedProjects";
import AboutPreview from "~/components/AboutPreview";
import type { ProjectsDataTypes } from "~/constants/types";
import projectsData from "../../../data/db.json";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Friendly Dev App | Welcome" },
    { name: "description", content: "custom website" },
  ];
}

export const loader = async ({ request }: Route.LoaderArgs): Promise<any[]> => {
  // const fetchedData = await fetch(`${import.meta.env.VITE_BASE_URL}/projects`);
  // if (!fetchedData.ok)
  // throw new Response("failed to fetch data", { status: 500 });

  // const data = await fetchedData.json();
  const filteredData = projectsData.projects.filter(
    (item: any) => item.featured
  );
  return filteredData;
};

const HomePage = ({ loaderData }: Route.ComponentProps) => {
  return (
    <>
      <FeaturedProjects projects={loaderData} count={2} />
      <AboutPreview />
    </>
  );
};

export default HomePage;
