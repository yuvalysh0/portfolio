import React from "react";
import ProjectTemplate from "@/app/components/ProjectTemplate";
import { publishedProjects } from "@/utils/projects";
import { siteUrl, socialImage } from "@/utils/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
  return publishedProjects.map((project) => ({
    id: project.id.toString(),
  }));
}

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = publishedProjects.find((proj) => proj.id === id);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: project.title,
    description: project.metaDescription ?? project.description,
    keywords: [
      ...project.tags,
      "Frontend Development",
      "Web Development",
      "Yuval Shalom",
    ],
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} | Yuval Shalom`,
      description: project.metaDescription ?? project.description,
      type: "article",
      url: `${siteUrl}/projects/${project.id}`,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Yuval Shalom`,
      description: project.metaDescription ?? project.description,
      images: [socialImage],
    },
  };
}

const ProjectPage = async ({ params }: Props) => {
  const { id } = await params;
  const project = publishedProjects.find((proj) => proj.id === id);

  if (!project?.projectPage) {
    notFound();
  }

  return <ProjectTemplate project={project.projectPage} />;
};

export default ProjectPage;
