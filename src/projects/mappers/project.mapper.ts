import type { Project } from "../types/project"

const localProjectToFirebaseProject = (projectLike: Partial<Project> & {files?: File[]}) => {
  if (projectLike.files?.length > 0)
}

export default {
  localProjectToFirebaseProject,
}