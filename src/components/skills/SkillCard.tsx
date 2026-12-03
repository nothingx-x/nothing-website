export type SkillCardProps = {
    name: string
    color: string
    textColor: string
}

export default function SkillCard({name, color, textColor}: SkillCardProps) {
    return (
        <div
            class={`flex justify-center items-center min-h-50 px-8 py-4 rounded-xl ${color} 
            hover:scale-105 hover:shadow-sm transition-all duration-100 cursor-pointer`}>
            <p class={`text-4xl ${textColor}`}>
                {name}
            </p>
        </div>
    )
}