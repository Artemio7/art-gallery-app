import { deleteDoc, doc } from 'firebase/firestore';

import { FirebaseDB } from '../../firebase/config';

import type { AppDispach, RootState } from '../../store/store';

import { deleteProyectById } from './projects-slice';

export const startDeletingProject = (id: string) => {
  return async (dispatch: AppDispach, getState: () => RootState) => {
    const { uid } = getState().auth;
    // const { active: project } = getState().projects;

    const docRef = doc(FirebaseDB, `${uid}/gallery/projects/${id}`);
    await deleteDoc(docRef);

    dispatch(deleteProyectById(id));
  };
};
