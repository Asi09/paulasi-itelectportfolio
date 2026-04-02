"use client";

import { PROJECTS } from "@/constants/project";
import { ProjectCard } from "@/components/common/ProjectCard";
import { Section } from "@/components/common/Section";

const filteredProjects = PROJECTS.slice(0, 2);

export function ProjectList() {
    return (
        <Section className="space-y-16 min-h-screen">
            <div className="space-y-6 text-center">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Projects</p>
                <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Projects & <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-orange-400 bg-clip-text text-transparent">Case Studies</span>
                </h2>
                <p className="mx-auto max-w-3xl text-base text-slate-300 sm:text-lg">
                    A curated selection of projects that showcase my design thinking, technical skills, and development approach.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {filteredProjects.length > 0 ? (
                    filteredProjects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        No projects found matching your criteria.
                    </div>
                )}
            </div>
        </Section>
    );
}