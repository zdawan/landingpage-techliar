"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Diamond } from "lucide-react";

const expertiseItems = [
    {
        number: "01",
        title: "Product Development",
        description:
            "Connect your AI with the tools you already use every day to keep data aligned and workflows seamlessly.",
        image: "/contents/product development.png",
    },
    {
        number: "02",
        title: "Automation Solutions",
        description:
            "Design intelligent automation systems that simplify processes, improve efficiency, create reliable workflows.",
        image: "/contents/automation.png",
    },
    {
        number: "03",
        title: "Automotive Engineering",
        description:
            "Develop practical automotive solutions that bring mechanical and electrical systems together for real-world use.",
        image: "/contents/mechnical enginerring.png",
    },
];

export default function CoreExpertise() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-white px-5 py-12 sm:px-6 sm:py-24 md:px-10 lg:py-32">
            <div className="mx-auto max-w-[1280px]">
                <div className="mb-7 flex flex-col items-center text-center sm:mb-14">
                    <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-4 sm:text-sm">
                        <Diamond size={14} strokeWidth={1.5} className="text-[#0274F5]" />
                        <span>Core Expertise</span>
                    </div>

                    <h2 className="max-w-[360px] text-[29px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:max-w-[640px] sm:text-[50px] md:text-[56px]">
                        End-to-End Engineering Capabilities
                    </h2>
                </div>

                <div className="sm:hidden">
                    <div className="relative h-[360px] overflow-hidden rounded-[24px] bg-[#101820] shadow-[0_22px_60px_rgba(17,24,39,0.2)]">
                        <AnimatePresence initial={false} mode="wait">
                            <motion.div
                                key={expertiseItems[activeIndex].number}
                                initial={{ opacity: 0, scale: 1.025 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.99 }}
                                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute inset-0"
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${activeIndex + 1} of ${expertiseItems.length}: ${expertiseItems[activeIndex].title}`}
                            >
                                <img
                                    src={expertiseItems[activeIndex].image}
                                    alt=""
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />

                                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                                    <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                                        Engineering capability
                                    </span>
                                    <span className="text-sm font-semibold tracking-[0.08em] text-white">
                                        {expertiseItems[activeIndex].number}
                                        <span className="text-white/60"> / 0{expertiseItems.length}</span>
                                    </span>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <h3 className="max-w-[300px] text-[26px] font-medium leading-[1.08] tracking-[-0.035em] text-white">
                                        {expertiseItems[activeIndex].title}
                                    </h3>
                                    <p className="mt-2.5 max-w-[340px] text-sm leading-[1.5] text-white/85">
                                        {expertiseItems[activeIndex].description}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => setActiveIndex((activeIndex - 1 + expertiseItems.length) % expertiseItems.length)}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E1E5E9] text-[#111111] transition-colors hover:border-[#0274F5] hover:text-[#0274F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2"
                            aria-label="Previous capability"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <div className="flex items-center gap-2" role="group" aria-label="Choose an engineering capability">
                            {expertiseItems.map((item, index) => (
                                <button
                                    key={item.number}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2 ${
                                        index === activeIndex
                                            ? "w-8 bg-[#0274F5]"
                                            : "w-2 bg-[#C9CDD1] hover:bg-[#8E959B]"
                                    }`}
                                    aria-label={`Show ${item.title}`}
                                    aria-current={index === activeIndex ? "true" : undefined}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setActiveIndex((activeIndex + 1) % expertiseItems.length)}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E1E5E9] text-[#111111] transition-colors hover:border-[#0274F5] hover:text-[#0274F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2"
                            aria-label="Next capability"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>

                <div className="hidden grid-cols-1 gap-3 sm:grid sm:grid-cols-2 sm:gap-5 lg:hidden">
                    {expertiseItems.map((item) => (
                        <article
                            key={item.number}
                            className="min-h-[180px] rounded-2xl border border-[#E5E7EB] bg-[#F4F8FC] p-4 transition-colors duration-300 sm:min-h-[220px] sm:p-6"
                        >
                            <div className="mb-3 flex items-start gap-3 sm:mb-5 sm:gap-4">
                                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white sm:h-20 sm:w-20">
                                    <img
                                        src={item.image}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <span className="ml-auto text-2xl font-bold text-[#0274F5] sm:text-3xl">
                                    {item.number}
                                </span>
                            </div>

                            <h3 className="text-lg font-medium text-[#111111] sm:text-xl">
                                {item.title}
                            </h3>
                            <p className="mt-1.5 text-[13px] font-normal leading-[1.45] text-[#6B7075] sm:mt-2 sm:text-sm sm:leading-[1.55]">
                                {item.description}
                            </p>
                        </article>
                    ))}
                </div>

                <div className="hidden w-full gap-3 overflow-hidden lg:flex lg:gap-4">
                    {expertiseItems.map((item, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <button
                                key={item.number}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                onMouseEnter={() => setActiveIndex(index)}
                                aria-pressed={isActive}
                                className={`group relative flex h-[390px] min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] ${
                                    isActive ? "flex-[3.5]" : "flex-1"
                                }`}
                            >
                                <img
                                    src={item.image}
                                    alt=""
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                                <div
                                    className={`absolute inset-0 transition-colors duration-700 ${
                                        isActive
                                            ? "bg-gradient-to-t from-black/80 via-black/25 to-black/5"
                                            : "bg-black/45 group-hover:bg-black/35"
                                    }`}
                                />

                                <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-7">
                                    <span
                                        className={`font-semibold leading-none tracking-[-0.04em] transition-all duration-500 ${
                                            isActive
                                                ? "text-[56px] text-white"
                                                : "text-[42px] text-white/85"
                                        }`}
                                    >
                                        {item.number}
                                    </span>

                                    {isActive ? (
                                        <div className="transition-all duration-500">
                                            <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-[26px]">
                                                {item.title}
                                            </h3>
                                            <p className="mt-3 max-w-[420px] text-base leading-[1.6] text-white/95">
                                                {item.description}
                                            </p>
                                        </div>
                                    ) : (
                                        <h3 className="self-center text-xl font-medium text-white [writing-mode:vertical-rl] rotate-180">
                                            {item.title}
                                        </h3>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
