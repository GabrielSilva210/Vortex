import Logo from '../ui/Logo'

export default function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-[380px]">
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <Logo />
          <span className="text-[15px] font-semibold">Tarefas</span>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>

        <p className="mt-6 text-center text-sm text-muted">{footer}</p>
      </div>
    </div>
  )
}
