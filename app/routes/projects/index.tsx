import type { Route } from "./+types";
import type { ProjectsDataTypes } from "~/constants/types";
import ProjectsCard from "~/components/ProjectsCard";

export const loader = async ({
  request,
}: Route.LoaderArgs): Promise<{ projects: ProjectsDataTypes[] }> => {
  const fetchedData = await fetch("http://localhost:8000/projects");
  const data = await fetchedData.json();

  return { projects: data };
};

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const { projects } = loaderData;

  console.log(projects);

  return (
    <>
      <h2 className="text-3xl text-white font-bold mb-8">🚀 Projects</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {projects.map((item, index) => {
          return <ProjectsCard project={item} key={index} />;
        })}
      </div>
    </>
  );
};

export default ProjectsPage;
