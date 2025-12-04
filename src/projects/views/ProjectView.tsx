import { useNavigate, useParams } from 'react-router';

import type { Project } from '../types/project';
import { useAppDispatch } from '../../store/reduxHooks';
import { showSnackbar } from '../../store/ui';
import { useProject } from '../hooks/useProject';
import { FullScreenMessage } from '../../shared/components';
import { ProjectForm } from '../components/ProjectForm';

export const ProjectView = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const dispatch = useAppDispatch();
  const { project, isError, error, mutation } = useProject(projectId || '');

  const handleSubmit = async (
    projectLike: Partial<Project> & { files?: File[] }
  ) => {
    await mutation.mutateAsync(projectLike, {
      onSuccess: (data) => {
        dispatch(
          showSnackbar({
            isOpen: true,
            message: 'Proyecto guardado exitosamente',
          })
        );
        navigate(`/projects/${data.id}`);
      },
      onError: (error) => {
        dispatch(
          showSnackbar({
            isOpen: true,
            message: error.message,
          })
        );
      },
    });
  };

  if (isError) return <FullScreenMessage message={error!.message} />;

  if (!project) return <FullScreenMessage message="Cargando..." />;

  return (
    <ProjectForm
      isPosting={mutation.isPending}
      project={project}
      onSubmit={handleSubmit}
    />
  );
};
