import {
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  getDocs,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../lib/firebase'

const tasksRef = (projectId) => collection(db, 'projects', projectId, 'tasks')
const taskRef = (projectId, taskId) => doc(tasksRef(projectId), taskId)

export function subscribeTasks(projectId, onData, onError) {
  return onSnapshot(
    tasksRef(projectId),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export async function createTask(projectId, uid, values) {
  const projectRef = doc(db, 'projects', projectId)
  const newTaskRef = doc(tasksRef(projectId))

  await runTransaction(db, async (tx) => {
    const project = await tx.get(projectRef)
    const number = (project.data().taskCounter ?? 0) + 1

    tx.update(projectRef, { taskCounter: number })
    tx.set(newTaskRef, {
      ...values,
      number,
      code: `TSK-${String(number).padStart(3, '0')}`,
      attachmentCount: 0,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })

  return newTaskRef.id
}

export function updateTask(projectId, taskId, values) {
  return updateDoc(taskRef(projectId, taskId), { ...values, updatedAt: serverTimestamp() })
}

export function moveTask(projectId, taskId, status) {
  return updateTask(projectId, taskId, { status })
}

export function joinTask(projectId, taskId, uid) {
  return updateTask(projectId, taskId, { assigneeIds: arrayUnion(uid) })
}

export function leaveTask(projectId, taskId, uid) {
  return updateTask(projectId, taskId, { assigneeIds: arrayRemove(uid) })
}

export async function deleteTask(projectId, taskId) {
  const ref = taskRef(projectId, taskId)
  const attachments = await getDocs(collection(ref, 'attachments'))

  const batch = writeBatch(db)
  attachments.forEach((attachment) => batch.delete(attachment.ref))
  batch.delete(ref)
  await batch.commit()
}
