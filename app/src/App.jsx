import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import Clips from "./pages/Clips.jsx";
import ClipEditor from "./pages/ClipEditor.jsx";
import Backgrounds from "./pages/Backgrounds.jsx";
import Voice from "./pages/Voice.jsx";
import Tracker from "./pages/Tracker.jsx";
import Studio from "./pages/Studio.jsx";
import Settings from "./pages/Settings.jsx";
import Console from "./Console.jsx";

const NAV = [
  { href: "/", label: "คลิป" },
  { href: "/new", label: "สร้างคลิป" },
  { href: "/backgrounds", label: "ฉากหลัง" },
  { href: "/voice", label: "เสียง" },
  { href: "/tracker", label: "Track content" },
  { href: "/settings", label: "ตั้งค่า" },
];

// hash routes (#/clip/01-distributed-db/02-search-engine): a local tool needs no router package
function useRoute() {
  const read = () => location.hash.slice(1) || "/";
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => {
      setRoute(read());
      scrollTo(0, 0);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);
  return route;
}

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage can be blocked (private mode); the toggle still works for this visit
    }
    setTheme(next);
  };
  return [theme, toggle];
}

function page(route) {
  if (route.startsWith("/clip/")) return <ClipEditor id={route.slice(6)} />;
  if (route === "/backgrounds") return <Backgrounds />;
  if (route === "/voice") return <Voice />;
  if (route === "/tracker") return <Tracker />;
  if (route === "/new") return <Studio />;
  if (route === "/settings") return <Settings />;
  return <Clips />;
}

export default function App() {
  const route = useRoute();
  const [theme, toggleTheme] = useTheme();
  const active = (href) => (href === "/" ? route === "/" || route.startsWith("/clip/") : route === href);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-5 px-4 py-3.5 sm:px-7">
          <a href="#/" className="mr-auto flex items-center gap-3 text-ink no-underline">
            <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[9px] bg-accent text-[0.95rem] font-extrabold text-paper">
              p<i className="not-italic text-pop">.</i>
            </span>
            <b className="text-xl font-extrabold tracking-[-0.01em]">VIDEO MANAGER</b>
          </a>
          <nav aria-label="เมนูหลัก">
            <ul className="flex flex-wrap gap-1.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={`#${n.href}`}
                    aria-current={active(n.href) ? "page" : undefined}
                    className="block rounded-full px-[0.85rem] py-[0.3rem] font-semibold text-copy no-underline hover:bg-line hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="สลับโหมดมืด"
            className="grid size-9 cursor-pointer place-items-center rounded-full border-2 border-ink text-ink"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1200px] grow px-4 pb-18 pt-14 sm:px-7">{page(route)}</main>
      <footer className="mx-auto w-full max-w-[1200px] px-4 pb-12 text-sm text-subtle sm:px-7">
        @princebot · อ่านข้อมูลจาก repo อย่างเดียว ยังไม่เชื่อม API
      </footer>
      <Console />
    </div>
  );
}
