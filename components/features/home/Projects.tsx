import { Section } from "@/components/common/Section";
import { ProjectCard } from "@/components/common/ProjectCard";
import { PROJECTS } from "@/constants/project";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Projects() {
    return (
        <Section id="projects" className="space-y-16">
            <div className="space-y-6 text-center">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Projects</p>
                <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Projects & <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-orange-400 bg-clip-text text-transparent">Case Studies</span>
                </h2>
                <p className="mx-auto max-w-3xl text-base text-slate-300 sm:text-lg">
                    A curated selection of projects that showcase my design thinking, technical skills, and development approach.
                </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
                {PROJECTS.slice(0, 2).map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>

            <div className="flex justify-center">
                <Link href="/projects">
                    <Button variant="outline" size="lg" className="group">
                        View all projects
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </Link>
            </div>
        </Section>
    );
}