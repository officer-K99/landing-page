import type { ProjectsDataTypes } from "~/constants/types";
import ProjectsCard from "./ProjectsCard";
import type { FC } from "react";

interface FeaturedProjectsPropsType {
  projects: ProjectsDataTypes[];
  count: number;
}

const FeaturedProjects: FC<FeaturedProjectsPropsType> = ({
  projects,
  count = 4,
}) => {
  const filteredProjects = projects.slice(0, count);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        🌟 Featured Projects
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {filteredProjects.map((item: ProjectsDataTypes) => {
          return <ProjectsCard project={item} key={item.id} />;
        })}
      </div>
    </section>
  );
};

export default FeaturedProjects;
