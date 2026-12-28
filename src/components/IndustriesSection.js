"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Diamond } from "lucide-react";

const industries = [
    {
        number: "01",
        title: "Defense",
        description:
            "Deep discovery into your market position, funnel",
        icon: "/images/industries/defense.svg",
    },
    {
        number: "02",
        title: "Agriculture",
        description:
            "Deep discovery into your market position, funnel",
        icon: "/images/industries/agri.svg",
    },
    {
        number: "03",
        title: "Automotive",
        description:
            "Deep discovery into your market position, funnel",
        icon: "/images/industries/automotive.svg",
    },
    {
        number: "04",
        title: "Manufacturing",
        description:
            "Deep discovery into your market position, funnel",
        icon: "/images/industries/manuf.svg",
    },
];

function IndustryCard({ industry, tabIndex = 0 }) {
    return (
        <Link
            href={`/industries/${industry.title
                .toLowerCase()
                .replace(" ", "-")}`}
            tabIndex={tabIndex}
            className="group relative flex h-[230px] w-full flex-col overflow-hidden rounded-2xl border border-[#DEDEDE] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9D8FB] hover:shadow-[0_15px_40px_rgba(2,116,245,0.08)] sm:h-[400px] sm:p-6"
        >
            <div className="flex h-[85px] items-center justify-center [perspective:800px] sm:h-[200px]">
                <img
                    src={industry.icon}
                    alt={`${industry.title} industry`}
                    className="h-[75px] w-[75px] object-contain transition-all duration-500 ease-out group-hover:[transform:rotateY(25deg)_scale(1.05)] sm:h-[145px] sm:w-[145px]"
                />
            </div>

            <span className="mt-auto text-base font-medium tracking-[-0.02em] text-[#0274F5]">
                {industry.number}
            </span>

            <h3 className="mt-2 text-lg font-medium leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[22px]">
                {industry.title}
            </h3>

            <p className="mt-2 text-[13px] font-normal leading-[1.45] text-[#565A5E] sm:text-[16px]">
                {industry.description}
            </p>
        </Link>
    );
}

export default function IndustriesSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (shouldReduceMotion) {
            return undefined;
        }

        const timer = setTimeout(() => {
            setActiveIndex((current) => (current + 1) % industries.length);
        }, 3600);

        return () => clearTimeout(timer);
    }, [activeIndex, shouldReduceMotion]);

    const showIndustry = (index) => {
        setActiveIndex((index + industries.length) % industries.length);
    };

    return (
        <section className="bg-white px-6 py-14 sm:py-24 md:px-10 lg:py-28">

            <div className="mx-auto max-w-[1280px]">

                {/* HEADER */}

                <div className="mb-8 flex flex-col items-center text-center sm:mb-12">

                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-4">

                        <Diamond
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#0274F5]"
                        />

                        <span>
                            Industries We Serve
                        </span>

                    </div>

                    <h2 className="max-w-[640px] text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[44px] md:text-[50px]">
                        Expertise Across Key Industries
                    </h2>

                </div>

                {/* INDUSTRY CARDS */}

                <div className="mx-auto w-full sm:hidden" role="group" aria-label="Industries we serve">
                    <div className="relative h-[260px] w-full">
                        {industries.map((industry, index) => {
                            const stackIndex = (index - activeIndex + industries.length) % industries.length;
                            const isActive = stackIndex === 0;

                            return (
                                <motion.div
                                    key={industry.number}
                                    initial={false}
                                    animate={{
                                        x: stackIndex * 3,
                                        y: stackIndex * 9,
                                        scale: 1 - stackIndex * 0.035,
                                        rotate: stackIndex === 0 ? 0 : stackIndex % 2 === 0 ? -1.2 : 1.2,
                                        zIndex: industries.length - stackIndex,
                                        opacity: stackIndex === industries.length - 1 ? 0.88 : 1,
                                    }}
                                    transition={
                                        shouldReduceMotion
                                            ? { duration: 0 }
                                            : { type: "spring", stiffness: 190, damping: 25, mass: 0.85 }
                                    }
                                    className="absolute inset-x-0 top-0 h-[230px] origin-top"
                                    aria-hidden={!isActive}
                                    style={{ pointerEvents: isActive ? "auto" : "none" }}
                                >
                                    <IndustryCard industry={industry} tabIndex={isActive ? 0 : -1} />
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-3 flex items-center justify-center gap-5">
                        <button
                            type="button"
                            onClick={() => showIndustry(activeIndex - 1)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E4E8] text-[#41464B] transition-colors hover:border-[#0274F5] hover:text-[#0274F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2"
                            aria-label="Previous industry"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <div className="flex items-center gap-2" role="group" aria-label="Choose industry">
                            {industries.map((industry, index) => (
                                <button
                                    key={industry.number}
                                    type="button"
                                    onClick={() => showIndustry(index)}
                                    className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2 ${
                                        index === activeIndex
                                            ? "w-6 bg-[#0274F5]"
                                            : "w-2 bg-[#C9CDD1] hover:bg-[#8E959B]"
                                    }`}
                                    aria-label={`Show ${industry.title} industry, ${index + 1} of ${industries.length}`}
                                    aria-current={index === activeIndex ? "true" : undefined}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => showIndustry(activeIndex + 1)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E4E8] text-[#41464B] transition-colors hover:border-[#0274F5] hover:text-[#0274F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2"
                            aria-label="Next industry"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>

                <div className="mx-auto hidden w-full max-w-[1280px] grid-cols-2 gap-6 sm:grid lg:grid-cols-4">
                    {industries.map((industry) => (
                        <IndustryCard key={industry.number} industry={industry} />
                    ))}
                </div>
            </div>

        </section>
    );
}