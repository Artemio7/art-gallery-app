import { collection, doc, setDoc, updateDoc } from 'firebase/firestore';
import { FirebaseDB } from '../../firebase/config';
import type { Project } from '../types/project';
import { fileUpload } from '../../helpers';
import projectMapper from '../mappers/project.mapper';

export const createUpdateProjectAction = async (
  uid: string,
  projectLike: Partial<Project> & { files?: File[] }
): Promise<Project> => {
  const { id, files = [], imagesUrls = [], ...rest } = projectLike;

  const isCreating = id === 'new';

  if (files.length > 0) {
    const uploadPromises = files.map((file) => fileUpload(file));
    const newUrls = await Promise.all(uploadPromises);
    imagesUrls.push(...newUrls);
  }

  const projectToSend = projectMapper.localProjectToFirebaseProject({
    ...rest,
    id,
    imagesUrls,
  });

  if (isCreating) {
    const newDoc = doc(collection(FirebaseDB, `${uid}/gallery/projects`));
    projectToSend.id = newDoc.id;
    await setDoc(newDoc, projectToSend);
  } else {
    const docRef = doc(FirebaseDB, `${uid}/gallery/projects/${id}`);
    await updateDoc(docRef, projectToSend);
  }

  return projectToSend as Project;
};
