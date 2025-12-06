import { formatISO } from 'date-fns';
import type { Project } from '../types/project';

const localProjectToFirebaseProject = (
  projectLike: Partial<Project> & { files?: File[] }
) => {
  return {
    ...projectLike,
    startDate: formatISO(projectLike.startDate!),
    endDate: formatISO(projectLike.endDate!),
  };
};

export default {
  localProjectToFirebaseProject,
};
