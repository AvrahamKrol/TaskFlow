import { NavLink } from 'react-router-dom'

export const AppHeader = () => {
  return (
    <header className="col-span-full grid grid-cols-subgrid bg-[#d8ddef] py-5">
      <nav className="col-start-2 flex gap-4">
        <NavLink
          to="/"
          end
          className="rounded-lg px-3 py-1.5 text-xl leading-6 hover:bg-(--clr-hov-main) aria-[current=page]:border-b-2 aria-[current=page]:border-(--clr-border)"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/tasks"
          className="rounded-lg px-3 py-1.5 text-xl leading-6 hover:bg-[--clr-hov-main] aria-[current=page]:border-b-2 aria-[current=page]:border-(--clr-border)"
        >
          Tasks
        </NavLink>
      </nav>
    </header>
  )
}
