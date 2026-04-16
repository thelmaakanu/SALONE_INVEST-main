"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function FloatingPaths({ position }: { position: number }) {
    const paths = Array.from({ length: 18 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 8 * position} -${189 + i * 8}C-${
            380 - i * 8 * position
        } -${189 + i * 8} -${312 - i * 8 * position} ${216 - i * 8} ${
            152 - i * 8 * position
        } ${343 - i * 8}C${616 - i * 8 * position} ${470 - i * 8} ${
            684 - i * 8 * position
        } ${875 - i * 8} ${684 - i * 8 * position} ${875 - i * 8}`,
        color: `rgba(209,101,39,${0.1 + i * 0.04})`, // Adapted to accent color
        width: 0.5 + i * 0.05,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            <svg
                className="w-full h-full text-primary" // Used primary accent color here
                viewBox="0 0 696 316"
                fill="none"
            >
                <title>Background Paths</title>
                {paths.map((path) => (
                    <motion.path
                        key={path.id}
                        d={path.d}
                        stroke="currentColor"
                        strokeWidth={path.width}
                        strokeOpacity={0.1 + path.id * 0.03}
                        initial={{ pathLength: 0.3, opacity: 0.6 }}
                        animate={{
                            pathLength: 1,
                            opacity: [0.3, 0.6, 0.3],
                            pathOffset: [0, 1, 0],
                        }}
                        transition={{
                            duration: 20 + Math.random() * 10,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "linear",
                        }}
                    />
                ))}
            </svg>
        </div>
    );
}

export function BackgroundPaths({
    title = "Invest in Sierra Leone",
}: {
    title?: string;
}) {
    const words = title.split(" ");

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
            <div className="absolute inset-0 max-w-[1400px] mx-auto opacity-30">
                <FloatingPaths position={1} />
                <FloatingPaths position={-1} />
            </div>

            <div className="relative z-10 container mx-auto px-4 md:px-6 text-center mt-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                    className="max-w-4xl mx-auto"
                >
                    <span className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-mono tracking-widest mb-8 border border-primary/20">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        SLIEPA APPROVED HUB
                    </span>

                    <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-medium tracking-tight mb-8">
                        {words.map((word, wordIndex) => (
                            <span
                                key={wordIndex}
                                className="inline-block mr-4 last:mr-0"
                            >
                                {word.split("").map((letter, letterIndex) => (
                                    <motion.span
                                        key={`${wordIndex}-${letterIndex}`}
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{
                                            delay: wordIndex * 0.1 + letterIndex * 0.03,
                                            type: "spring",
                                            stiffness: 150,
                                            damping: 25,
                                        }}
                                        className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/80 dark:from-white dark:to-white/80"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </h1>

                    <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                        Your central gateway to establishing and scaling your enterprise. Access business licensing, exclusive sector tax-holidays, and direct trade facilitators.
                    </p>

                    <div
                        className="inline-block group relative bg-gradient-to-b from-primary/20 to-transparent p-px rounded-3xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-500"
                    >
                        <Button
                            asChild
                            variant="ghost"
                            className="rounded-[1.4rem] px-8 py-7 text-lg font-semibold backdrop-blur-md bg-background text-foreground hover:bg-background transition-all duration-300 group-hover:-translate-y-0.5 border border-primary/20 hover:shadow-[0_0_20px_rgba(209,101,39,0.2)]"
                        >
                            <Link href="/">
                                <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                                    Start Investment Journey
                                </span>
                                <span className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary">
                                    →
                                </span>
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
