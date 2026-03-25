export const projectDetailKeys = [
  "projectType",
  "context",
  "status",
  "tech",
] as const;

export type ProjectDetailKey = (typeof projectDetailKeys)[number];
export type TProjectDetailMap = Record<ProjectDetailKey, string>;

export const projectDetailMap: TProjectDetailMap = {
  projectType: "Project Type",
  context: "Context",
  status: "Status",
  tech: "Tech",
};

export const timelineKeys = [
  "New Tech",
  "Certs",
  "Notable Projects",
  "Education",
  "Employment",
] as const;

export type TimelineKeys = (typeof timelineKeys)[number];

export interface ProjectCardFrontmatter {
  id: string;
  pType: string;
  context: string;
  status: string;
  tech: string;
  images: { src: string; caption: string }[];
}
