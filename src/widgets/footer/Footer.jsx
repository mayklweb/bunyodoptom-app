import { Link, useLocation } from "react-router-dom";
import { CartIcon, HomeIcon, ProductsIcon, UserIcon } from "../../assets/icons";
import { useProfile } from "../../features/auth/hooks/useAuthUser";

function Footer() {
  const { data: user } = useProfile();
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: "/", icon: HomeIcon, label: "Asosiy" },
    { path: "/categories", icon: ProductsIcon, label: "Katalog" },
    { path: "/cart", icon: CartIcon, label: "Savat" },
    { path: "/profile", icon: UserIcon, label: user ? user.name : "Kirish" },
  ];

  return (
    <footer className="fixed z-[4] bottom-0 left-0 w-full rounded-t-3xl border-t border-black/5 bg-white/80 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 pb-safe">
      <div className="container">
        <div className="flex items-center justify-between py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex-1 flex justify-center"
              >
                <div
                  className={`flex items-center justify-center flex-col gap-0.5 px-4 py-1.5 rounded-2xl transition-all duration-200 ${
                    active ? "bg-primary/10" : ""
                  }`}
                >
                  <span
                    className={`transition-colors duration-200 ${
                      active ? "text-primary" : "text-zinc-400"
                    }`}
                  >
                    <Icon active={active} />
                  </span>
                  <span
                    className={`text-[11px] leading-tight max-w-[64px] truncate transition-colors duration-200 ${
                      active
                        ? "text-primary font-semibold"
                        : "text-zinc-400 font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

export default Footer;