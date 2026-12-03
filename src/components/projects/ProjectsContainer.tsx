import type {HTMLAttributes} from "preact";

type ProjectSliderProps = HTMLAttributes<HTMLDivElement>

export default function ProjectsSlider({children}: ProjectSliderProps) {
    return (
        <div class="w-full h-200 bg-zinc-800 rounded-xl overflow-y-scroll px-4 py-2 flex flex-col gap-4 drop-shadow-sm">
            {children}
        </div>
    )
}