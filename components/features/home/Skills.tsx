
import { Atom, Code2, Layout, Waves, Zap } from "lucide-react";
import { Section } from "@/components/common/Section";

const skills = [
    {
        name: "Frontend",
        description: "Building polished, responsive interfaces with modern workflows.",
        items: [
            { label: "React", level: "Advanced", icon: Atom },
            { label: "JavaScript", level: "Advanced", icon: Zap },
            { label: "Tailwind CSS", level: "Advanced", icon: Waves },
            { label: "Framer Motion", level: "Intermediate", icon: Layout },
        ],
    },
];

export function Skills() {
    return (
        <Section id="skills" className="bg-[#020917] rounded-[2rem] border border-white/10 shadow-2xl shadow-cyan-500/10 px-6 py-16 lg:px-12 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <div className="text-center mb-14">
                    <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-300">
                        <span className="h-2 w-2 rounded-full bg-cyan-300" />
                        Expertise
                    </p>
                    <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Skills & <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-orange-400 bg-clip-text text-transparent">Technologies</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                        I specialize in modern frontend development with a focus on React, JavaScript, and creating beautiful user interfaces.
                    </p>
                </div>

                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Frontend</p>
                                <h3 className="mt-3 text-3xl font-semibold text-white">Developer skills</h3>
                            </div>
                            <div className="h-12 w-full max-w-xs rounded-full bg-cyan-500/10 p-3 text-center text-sm font-medium uppercase tracking-[0.24em] text-cyan-200">
                                Open to new projects
                            </div>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                            {skills[0].items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.label} className="group rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-6 transition hover:border-cyan-400/30 hover:bg-slate-900/95">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-cyan-300 transition group-hover:bg-cyan-500/10">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <div className="mt-6 space-y-2">
                                            <h4 className="text-xl font-semibold text-white">{item.label}</h4>
                                            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">{item.level}</p>
                                        </div>
                                        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-900">
                                            <div className={`h-full rounded-full bg-gradient-to-r from-cyan-400 to-orange-400 ${item.level === "Intermediate" ? "w-3/4" : "w-full"}`} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}