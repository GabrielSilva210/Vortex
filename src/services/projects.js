import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { AppError } from '../lib/errors'
import { findUserByEmail } from './users'

const projectsRef = collection(db, 'projects')

const createdAt = (project) => project.createdAt?.toMillis() ?? Number.MAX_SAFE_INTEGER

export function subscribeProjects(uid, onData, onError) {
  const projectsQuery = query(projectsRef, where('memberIds', 'array-contains', uid))

  return onSnapshot(
    projectsQuery,
    (snapshot) => {
      const projects = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      onData(projects.sort((a, b) => createdAt(a) - createdAt(b)))
    },
    onError,
  )
}

export async function createProject(name, uid) {
  const ref = await addDoc(projectsRef, {
    name,
    ownerId: uid,
    memberIds: [uid],
    taskCounter: 0,
    createdAt: serverTimestamp(),
  })
  return ref.id
}

export async function addMemberByEmail(project, email) {
  const user = await findUserByEmail(email)

  if (!user) {
    throw new AppError('Nenhuma conta encontrada com este e-mail. A pessoa precisa se cadastrar primeiro.')
  }
  if (project.memberIds.includes(user.uid)) {
    throw new AppError('Esta pessoa já faz parte do projeto.')
  }

  await updateDoc(doc(projectsRef, project.id), { memberIds: arrayUnion(user.uid) })
  return user
}

export function removeMember(projectId, uid) {
  return updateDoc(doc(projectsRef, projectId), { memberIds: arrayRemove(uid) })
}
