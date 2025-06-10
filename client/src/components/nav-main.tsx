import type { NavMainItem } from "@/types/nav-main.type";
import { NavLink } from "react-router";

const NavMain = ({
  items,
  className,
}: {
  items: NavMainItem[];
  className?: string;
}) => {
  return (
    <nav className={className}>
      {items.map((item, idx) => (
        <NavLink
          key={idx}
          to={item.url}
          className={({ isActive }) =>
            isActive ? "text-amber-300" : "hover:text-amber-300"
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
};

export default NavMain;
