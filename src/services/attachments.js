import {
  collection,
  doc,
  increment,
  onSnapshot,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { ATTACHMENT_TYPES, MAX_ATTACHMENT_BYTES } from '../lib/constants'
import { AppError } from '../lib/errors'
import { formatBytes } from '../lib/format'

const taskRef = (projectId, taskId) => doc(db, 'projects', projectId, 'tasks', taskId)
const attachmentsRef = (projectId, taskId) => collection(taskRef(projectId, taskId), 'attachments')

export function readAttachment(file) {
  if (!ATTACHMENT_TYPES.includes(file.type)) {
    return Promise.reject(new AppError('Formato não permitido. Use PNG, JPG, SVG ou PDF.'))
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return Promise.reject(
      new AppError(
        `O arquivo tem ${formatBytes(file.size)}. O limite é ${formatBytes(MAX_ATTACHMENT_BYTES)}.`,
      ),
    )
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () =>
      resolve({ name: file.name, type: file.type, size: file.size, data: reader.result })
    reader.onerror = () => reject(new AppError('Não foi possível ler o arquivo.'))
    reader.readAsDataURL(file)
  })
}

export function subscribeAttachments(projectId, taskId, onData) {
  return onSnapshot(
    attachmentsRef(projectId, taskId),
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      onData(items.sort((a, b) => (a.createdAt?.toMillis() ?? Infinity) - (b.createdAt?.toMillis() ?? Infinity)))
    },
    console.error,
  )
}

export async function addAttachment(projectId, taskId, uid, attachment) {
  const ref = doc(attachmentsRef(projectId, taskId))
  const batch = writeBatch(db)

  batch.set(ref, { ...attachment, createdBy: uid, createdAt: serverTimestamp() })
  batch.update(taskRef(projectId, taskId), { attachmentCount: increment(1) })
  await batch.commit()
}

export async function removeAttachment(projectId, taskId, attachmentId) {
  const batch = writeBatch(db)

  batch.delete(doc(attachmentsRef(projectId, taskId), attachmentId))
  batch.update(taskRef(projectId, taskId), { attachmentCount: increment(-1) })
  await batch.commit()
}
