import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <header>
        <p>Мои финансы</p>
        <nav aria-label="Основная навигация">
          <NavLink to="/" end>
            Дашборд
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Учебный проект «Мои финансы»</footer>
    </div>
  );
}
