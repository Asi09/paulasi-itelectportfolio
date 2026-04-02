import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
    project: {
        title: string;
        category?: string;
        description: string;
        tags: string[];
        image: string;
        links: {
            github: string;
        };
    };
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-2xl shadow-cyan-500/10 transition-all hover:-translate-y-1 hover:border-cyan-400/30">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-950">
                <Image
                    src={project.image}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {project.category && (
                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300 backdrop-blur-sm">
                        {project.category}
                    </div>
                )}
            </div>

            <div className="p-8 space-y-6">
                <div className="space-y-3">
                    <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="text-sm leading-7 text-slate-300">{project.description}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-100">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-1">
                    <Button size="sm" className="w-full justify-center bg-cyan-500 text-white hover:bg-cyan-400" asChild>
                        <Link href={project.links.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" /> View Repo
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}