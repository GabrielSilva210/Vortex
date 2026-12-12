import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Board from '../components/board/Board'
import BoardToolbar from '../components/board/BoardToolbar'
import Header from '../components/layout/Header'
import MembersModal from '../components/project/MembersModal'
import ProjectFormModal from '../components/project/ProjectFormModal'
import TaskModal from '../components/task/TaskModal'
import Button from '../components/ui/Button'
import Notice from '../components/ui/Notice'
import Splash from '../components/ui/Splash'
import { useAuth } from '../contexts/AuthContext'
import { useMembers } from '../hooks/useMembers'
import { useProjects } from '../hooks/useProjects'
import { useTasks } from '../hooks/useTasks'
import { groupTasks, readLastProject, saveLastProject } from '../lib/board'
import { LAST_PROJECT_KEY } from '../lib/constants'
import { createProject } from '../services/projects'
import { moveTask } from '../services/tasks'

function loadErrorMessage(error) {
  if (error.code === 'permission-denied') {
    return 'Sem permissão para ler os dados. Publique as regras do Firestore (veja o README).'
  }
  return 'Não foi possível carregar os dados. Verifique sua conexão.'
}

export default function BoardPage() {
  const { user } = useAuth()
  const { projectId } = useParams()
  const navigate = useNavigate()

  const { projects, loading: loadingProjects, error: projectsError } = useProjects(user.uid)
  const project = projects.find((item) => item.id === projectId)

  const { tasks, loading: loadingTasks, error: tasksError } = useTasks(project?.id)
  const { members, byId } = useMembers(project?.memberIds)

  const [filters, setFilters] = useState({ query: '', priority: 'all', sort: 'dueDate' })
  const [dialog, setDialog] = useState(null)
  const [notice, setNotice] = useState('')

  const columns = useMemo(() => groupTasks(tasks, filters), [tasks, filters])
  const editingTask = dialog?.taskId ? tasks.find((task) => task.id === dialog.taskId) : null

  useEffect(() => {
    if (loadingProjects || projects.length === 0 || project) return
    const remembered = projects.find((item) => item.id === readLastProject(LAST_PROJECT_KEY))
    navigate(`/p/${(remembered ?? projects[0]).id}`, { replace: true })
  }, [loadingProjects, projects, project, navigate])

  useEffect(() => {
    if (project) saveLastProject(LAST_PROJECT_KEY, project.id)
  }, [project])

  useEffect(() => {
    if (dialog?.taskId && !loadingTasks && !editingTask) setDialog(null)
  }, [dialog, loadingTasks, editingTask])

  const closeDialog = useCallback(() => setDialog(null), [])

  const handleMove = (task, status) => {
    moveTask(project.id, task.id, status).catch((error) => {
      console.error(error)
      setNotice('Não foi possível mover a tarefa.')
    })
  }

  async function handleCreateProject(name) {
    const id = await createProject(name, user.uid)
    closeDialog()
    navigate(`/p/${id}`)
  }

  const loadError = projectsError ?? tasksError

  function renderContent() {
    if (loadError) return <Notice>{loadErrorMessage(loadError)}</Notice>
    if (loadingProjects || (projects.length > 0 && !project)) return <Splash />

    if (!project) {
      return (
        <div className="mx-auto mt-24 max-w-sm text-center">
          <h1 className="text-xl font-semibold tracking-tight">Crie seu primeiro projeto</h1>
          <p className="mt-2 text-sm text-muted">
            Um projeto reúne o quadro de tarefas e as pessoas que trabalham nele.
          </p>
          <Button className="mt-6" onClick={() => setDialog({ type: 'project' })}>
            Criar projeto
          </Button>
        </div>
      )
    }

    return (
      <>
        <BoardToolbar
          projects={projects}
          project={project}
          members={members}
          filters={filters}
          onFiltersChange={setFilters}
          onSelectProject={(id) => navigate(`/p/${id}`)}
          onCreateProject={() => setDialog({ type: 'project' })}
          onOpenMembers={() => setDialog({ type: 'members' })}
        />

        {notice && <Notice onDismiss={() => setNotice('')}>{notice}</Notice>}

        {loadingTasks ? (
          <Splash />
        ) : (
          <Board
            columns={columns}
            membersById={byId}
            onOpenTask={(taskId) => setDialog({ type: 'task', taskId })}
            onCreateTask={(status) => setDialog({ type: 'task', status })}
            onMoveTask={handleMove}
          />
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        search={filters.query}
        onSearchChange={(query) => setFilters((current) => ({ ...current, query }))}
        onNewTask={() => setDialog({ type: 'task', status: 'open' })}
        canCreate={Boolean(project)}
      />

      <main className="mx-auto w-full max-w-[1600px] px-8 pb-16 pt-7">{renderContent()}</main>

      {dialog?.type === 'task' && project && (!dialog.taskId || editingTask) && (
        <TaskModal
          key={dialog.taskId ?? 'new'}
          projectId={project.id}
          task={editingTask}
          initialStatus={dialog.status}
          members={members}
          userId={user.uid}
          onClose={closeDialog}
        />
      )}

      {dialog?.type === 'members' && project && (
        <MembersModal
          project={project}
          members={members}
          currentUserId={user.uid}
          onClose={closeDialog}
        />
      )}

      {dialog?.type === 'project' && (
        <ProjectFormModal onSubmit={handleCreateProject} onClose={closeDialog} />
      )}
    </div>
  )
}
