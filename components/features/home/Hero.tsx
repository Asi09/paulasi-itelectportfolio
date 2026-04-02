import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Section } from "@/components/common/Section";

export function Hero() {
    return (
        <Section className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-4rem)]">
            <div className="flex flex-col items-center lg:items-start justify-center space-y-8">
                <div className="space-y-4 text-center lg:text-left">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary ring-1 ring-primary/20">
                        Frontend Developer
                    </span>
                    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                        Crafting digital <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-orange-400 bg-clip-text text-transparent">experiences</span>
                    </h1>
                    <p className="max-w-xl text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        I design and build beautiful, responsive web interfaces with modern React, clean code architecture, and smooth animations.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Link href="/projects">
                        <Button size="lg" className="group w-full lg:w-auto">
                            View My Work
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline" size="lg" className="w-full lg:w-auto">
                            Contact
                        </Button>
                    </Link>
                </div>

                <div className="flex items-center gap-4 text-muted-foreground">
                    <Link href="https://github.com/Asi09" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                        <Github className="h-6 w-6" />
                        <span className="sr-only">GitHub</span>
                    </Link>
                   
                    <Link href="mailto:paulasi.espinosa09@gmail.com" className="hover:text-foreground transition-colors">
                        <Mail className="h-6 w-6" />
                        <span className="sr-only">Email</span>
                    </Link>
                </div>
            </div>

            <div className="grid w-full place-items-center">
                <div className="relative w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/80 p-6 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
                    <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(248,113,113,0.16),_transparent_30%)]" />
                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                            <span className="h-2 w-2 rounded-full bg-cyan-400" />
                            Open to projects
                        </div>

                        <div className="rounded-[1.5rem] overflow-hidden border border-white/10 shadow-xl">
                            <Image
                                src="/profile.jpg"
                                alt="Portfolio profile card"
                                width={500}
                                height={500}
                                className="h-[320px] w-full object-cover"
                            />
                        </div>

                        <div className="space-y-2 text-center">
                            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Available Now</p>
                            <h2 className="text-2xl font-semibold text-white">Available Now</h2>
                            <p className="text-sm text-muted-foreground">Interested in new opportunities and collaborations.</p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
