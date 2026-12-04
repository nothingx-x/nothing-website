import Button from "@/components/ui/Button.tsx";
import {Bars3Icon} from "@heroicons/react/24/outline";

const links: NavigationLink[] = [
    {name: "Home", url: "/"},
    {name: "Blog (In Persian)", url: "/blog"},
    {name: "Github", url: "https://github.com/nothingx-x"},
    {name: "Telegram", url: "https://telegram.me/Dont_Be_Nothing"},
]

export interface NavigationLink {
    name: string
    url: string
}

type HeaderProps = {
    pathname: string
}

export default function Header({pathname}: HeaderProps) {
    return (
        <header class="w-full mx-auto flex gap-2 justify-between md:justify-around items-center bg-primary p-4 border-secondary border-b font-light">
            {/*  Logo  */}
            <a class="flex gap-2 items-center" href={"/"}>
                <img class="rounded-xl" src={"/profile.png"} alt={"logo"} width={60} height={60}/>
                <p class="text-2xl text-background lowercase">NOTHINGX-X</p>
            </a>

            {/*  Navigation  */}
            <nav class="flex items-center text-background">
                <ul class="gap-30 items-center justify-between hidden md:flex md:text-xl">
                    {links.map((value, index) =>
                        <li>
                            <a href={value.url} class="cursor-pointer">
                                {value.name}
                            </a>
                        </li>
                    )}
                </ul>
            </nav>

            <Button className="md:hidden size-10 bg-secondary rounded-xl">
                <Bars3Icon class={"text-background size-10"}/>
            </Button>
        </header>
    )
}