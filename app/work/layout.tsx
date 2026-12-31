import type { ReactNode } from "react";

import { ProjectsFrame } from "@/components/home/ProjectsFrame";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <ProjectsFrame>{children}</ProjectsFrame>;
}
