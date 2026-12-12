import { useEffect, useRef, useState } from "preact/hooks";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const links: NavigationLink[] = [
  { name: "Home", url: "/" },
  { name: "Blog (In Persian)", url: "/blog" },
  { name: "Github", url: "https://github.com/nothingx-x" },
  { name: "Telegram", url: "https://telegram.me/Dont_Be_Nothing" },
];

export interface NavigationLink {
  name: string;
  url: string;
}

type HeaderProps = {
  pathname: string;
};

export default function Header({ pathname }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => setIsMenuOpen(false);

  // Close the menu after navigating to another page.
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      class="w-full mx-auto fixed z-50 bg-primary p-4 border-secondary border-b font-light"
    >
      <div class="flex gap-2 justify-between md:justify-around items-center">
        {/*  Logo  */}
        <a class="flex gap-2 items-center" href={"/"}>
          <img
            class="rounded-xl"
            src={"/profile.png"}
            alt={"logo"}
            width={60}
            height={60}
          />
          <p class="text-2xl text-background lowercase">NOTHINGX-X</p>
        </a>

        {/*  Navigation  */}
        <nav class="flex items-center text-background">
          <ul class="gap-30 items-center justify-between hidden md:flex md:text-xl">
            {links.map((value, index) => (
              <li>
                <a href={value.url} class="cursor-pointer">
                  {value.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          class="md:hidden flex items-center justify-center size-10 bg-secondary rounded-xl cursor-pointer"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <XMarkIcon class={"text-background size-6"} />
          ) : (
            <Bars3Icon class={"text-background size-6"} />
          )}
        </button>
      </div>

      {/*  Mobile navigation  */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        class={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100 mt-2 visible"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <nav class="text-background">
          <ul class="flex flex-col">
            {links.map((value) => (
              <li>
                <a
                  href={value.url}
                  class={`block rounded-xl px-4 py-3 text-lg hover:bg-secondary/60 transition-colors ${
                    value.url === pathname ? "text-background font-bold" : ""
                  }`}
                  onClick={closeMenu}
                >
                  {value.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
