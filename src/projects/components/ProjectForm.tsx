import { addMinutes, isBefore } from 'date-fns';
import { useForm, Controller } from 'react-hook-form';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import SaveOutlined from '@mui/icons-material/SaveOutlined';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

import type { Project } from '../types/project';
import filesMapper from '../../shared/mapers/files.mapper';
import {
  CustomDatePicker,
  EditableTypography,
  ImageGallery,
} from '../../shared/components';

interface Props {
  isPosting: boolean;
  project: Project;

  onSubmit: (
    projectLike: Partial<Project> & { files?: File[] }
  ) => Promise<void>;
}

interface FormInputs extends Project {
  files: File[];
}

export const ProjectForm = ({ isPosting, project, onSubmit }: Props) => {
  const { control, handleSubmit, register, watch } = useForm<FormInputs>({
    defaultValues: {
      ...project,
      files: [],
    },
  });

  const minEndDate = addMinutes(watch('startDate'), 30);

  return (
    <Container maxWidth={false}>
      <Stack
        className="animate__animated animate__fadeIn animate__faster"
        spacing={2}
      >
        {/* ProjectForm */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container justifyContent="space-between" mb={2}>
            <Grid>
              <Controller
                control={control}
                name="title"
                defaultValue={project.title}
                render={({ field }) => (
                  <EditableTypography title={field.value} {...field} />
                )}
              />
            </Grid>

            <Grid>
              <Button
                type="submit"
                disabled={isPosting}
                color="primary"
                sx={{ padding: 2 }}
              >
                <SaveOutlined sx={{ fontSize: 30, mr: 1 }} />
                {isPosting ? 'Guardando' : 'Guardar'}
              </Button>
            </Grid>
          </Grid>

          <TextField
            defaultValue={project.description}
            sx={{ mb: 2 }}
            fullWidth
            multiline
            placeholder="Ingrese detalles acerca del proyecto"
            minRows={5}
            {...register('description')}
          />

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                control={control}
                name="startDate"
                defaultValue={project.startDate}
                rules={{
                  validate: (value) => !isBefore(value, project.startDate),
                }}
                render={({ field, fieldState: { error } }) => (
                  <CustomDatePicker
                    label="Fecha de inicio"
                    hasError={!!error}
                    value={new Date(field.value)}
                    onChange={field.onChange}
                    minDate={new Date()}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                control={control}
                name="endDate"
                defaultValue={project.endDate}
                rules={{
                  validate: (value) => !isBefore(value, minEndDate),
                }}
                render={({ field, fieldState: { error } }) => (
                  <CustomDatePicker
                    label="Fecha de fin"
                    hasError={!!error}
                    value={new Date(field.value)}
                    onChange={field.onChange}
                    minDateTime={minEndDate}
                  />
                )}
              />
            </Grid>
          </Grid>
        </form>

        {/* Image gallery */}
        <Controller
          control={control}
          name="files"
          render={({ field }) => {
            const images = filesMapper.filesToUrl(field.value);

            return (
              <ImageGallery
                images={[...project.imagesUrls, ...images]}
                addNewImages={(files) =>
                  field.onChange([...field.value, ...files])
                }
              />
            );
          }}
        />
      </Stack>
    </Container>
  );
};
