import { Outlet } from "react-router";

export default function Root() {
  return (
    <>
      <nav>Si aparece esto funciona</nav>
      <Outlet />
    </>
  );
}
