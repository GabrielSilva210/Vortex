import { LogOut, Plus, Search } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { signOut } from '../../services/auth'
import Avatar from '../ui/Avatar'
import Button from '../ui/Button'
import Logo from '../ui/Logo'
import Popover, { MenuItem } from '../ui/Popover'

function UserMenu({ profile }) {
  return (
    <Popover
      align="right"
      renderTrigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-label="Menu da conta"
          aria-haspopup="menu"
          aria-expanded={open}
          className="rounded-full"
        >
          <Avatar user={profile} size={32} neutral />
        </button>
      )}
    >
      {() => (
        <>
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-[13px] font-semibold">{profile.name}</p>
            <p className="truncate text-xs text-muted">{profile.email}</p>
          </div>
          <MenuItem onClick={signOut} className="mt-1 justify-start gap-2.5">
            <LogOut size={15} aria-hidden />
            Sair
          </MenuItem>
        </>
      )}
    </Popover>
  )
}

export default function Header({ search, onSearchChange, onNewTask, canCreate }) {
  const { profile } = useAuth()

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-[66px] max-w-[1600px] items-center justify-between gap-4 px-8">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[15px] font-semibold">Tarefas</span>
        </div>

        <div className="flex items-center gap-3">
          <label className="relative block">
            <span className="sr-only">Buscar tarefas</span>
            <Search
              size={16}
              aria-hidden
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Buscar tarefas"
              className="h-11 w-36 rounded-lg border border-line bg-transparent pl-10 pr-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none sm:w-[260px]"
            />
          </label>

          <Button size="lg" onClick={onNewTask} disabled={!canCreate}>
            <Plus size={16} aria-hidden />
            <span className="hidden sm:inline">Nova tarefa</span>
            <span className="sr-only sm:hidden">Nova tarefa</span>
          </Button>

          <div className="ml-1.5">
            <UserMenu profile={profile} />
          </div>
        </div>
      </div>
    </header>
  )
}
