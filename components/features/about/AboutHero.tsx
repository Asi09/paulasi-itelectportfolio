
import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
    return (
        <Section className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)] bg-white/90 dark:bg-slate-950/95 rounded-[2rem] border border-slate-200/75 dark:border-white/10 shadow-2xl shadow-slate-200/30 dark:shadow-cyan-500/10 backdrop-blur-xl">
            <div className="space-y-8">
                <div className="inline-flex items-center gap-3 rounded-full border border-slate-300/70 bg-slate-100/90 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-900 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    About Me
                </div>

                <div className="space-y-6">
                    <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Frontend developer with <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-orange-400 bg-clip-text text-transparent">passion for design</span>
                    </h1>
                    <p className="max-w-xl text-slate-700 dark:text-slate-300 sm:text-lg md:text-xl/relaxed">
                        I'm Paul Asi Espinosa, a frontend developer based in Cebu. I create responsive web applications with clean code and thoughtful design. I'm passionate about building beautiful, user-friendly experiences.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/projects">
                        <Button size="lg" className="w-full sm:w-auto">
                            View Projects
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Link href="/#skills">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            My Skills
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="relative w-full overflow-hidden rounded-[2rem] border border-slate-200/75 bg-slate-50/90 p-5 shadow-2xl shadow-slate-200/30 dark:border-white/10 dark:bg-slate-950/80 dark:shadow-cyan-500/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.12),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(248,113,113,0.12),_transparent_30%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(248,113,113,0.18),_transparent_30%)]" />
                <div className="relative z-10 grid gap-6">
                    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_40px_80px_-40px_rgba(56,189,248,0.35)]">
                        <Image
                            src="/about.jpg"
                            alt="Profile image"
                            width={800}
                            height={600}
                            className="h-[350px] w-full object-cover"
                        />
                    </div>

                    <div className="rounded-[1.5rem] bg-white p-6 ring-1 ring-slate-200/70 dark:bg-slate-900/90 dark:ring-white/10">
                        <span className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-cyan-300/80">Current focus</span>
                        <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Modern Web Development</h2>
                        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-muted-foreground">
                            React, Tailwind CSS, and modern design patterns.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                                <span key={tech} className="rounded-full border border-slate-200/70 bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-muted-foreground">
                                    {tech}
                                </span>
                            ))}
                        </div>
                   
                    </div>
                </div>
            </div>
        </Section>
    );
}
