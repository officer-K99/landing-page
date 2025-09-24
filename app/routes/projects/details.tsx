import type { Route } from "./+types";
import type { ProjectsDataTypes } from "~/constants/types";
import type { FC } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router";
import projectsData from "../../../data/db.json";

export const clientLoader = async ({
  request,
  params,
}: Route.ClientLoaderArgs): Promise<any> => {
  // const fetchedData = await fetch(
  // `${import.meta.env.VITE_BASE_URL}/projects/${params.id}`
  // );

  // if (!fetchedData.ok)
  // throw new Response("failed to fetch data", { status: 404 });

  // const data = await fetchedData.json();

  const data = projectsData.projects.find((item: any) => item.id == params.id);
  return data;
};

export const HydrateFallback = () => {
  return <div>Loading...</div>;
};

const ProjectDetailsPage: FC<Route.ComponentProps> = ({ loaderData }) => {
  const project = loaderData;

  return (
    <>
      {project && (
        <>
          <Link
            to="/projects"
            className="flex items-center text-blue-400 hover:text-blue-500 mb-6 transition"
          >
            <FaArrowLeft className="mr-2" /> Back To Projects
          </Link>

          <div className="grid gap-8 md:grid-cols-2 items-start">
            <div>
              <img
                src={project.image}
                alt={project.title}
                className="w-full rounded-lg shadow-md"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-blue-400 mb-4">
                {project.title}
              </h1>
              <p className="text-gray-300 text-sm mb-4">
                {new Date(project.date).toLocaleDateString()} •{" "}
                {project.category}
              </p>
              <p className="text-gray-200 mb-6">{project.description}</p>

              <a
                href={project.url}
                target="_blank"
                className="inline-block cursor-pointer text-white bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
              >
                View Live Site →
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ProjectDetailsPage;
