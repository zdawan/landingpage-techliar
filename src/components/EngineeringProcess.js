"use client";

import { useState } from "react";
import { Diamond, Compass, Target, PenTool, Cpu, Rocket } from "lucide-react";

const processSteps = [
    {
        number: "01",
        title: "Discover",
        description:
            "Deep discovery into your market position, funnel economics, team structure, and strategic constraints. We find the real bottleneck, not just the surface symptoms.",
        Icon: Compass,
    },
    {
        number: "02",
        title: "Define",
        description:
            "We define the engineering requirements, technical direction, priorities, and constraints needed to move the project forward.",
        Icon: Target,
    },
    {
        number: "03",
        title: "Design",
        description:
            "Our team develops practical designs and engineering solutions focused on performance, reliability, and real-world application.",
        Icon: PenTool,
    },
    {
        number: "04",
        title: "Develop",
        description:
            "We turn concepts into functional systems through engineering, prototyping, integration, and iterative development.",
        Icon: Cpu,
    },
    {
        number: "05",
        title: "Deliver",
        description:
            "Solutions are tested, refined, and prepared for reliable deployment with a focus on measurable results and long-term performance.",
        Icon: Rocket,
    },
];

export default function EngineeringProcess() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-white px-6 py-14 sm:py-24 md:px-10 lg:py-32">

            <div className="mx-auto max-w-[1280px]">

                {/* HEADER */}

                <div className="mb-8 flex flex-col items-center text-center sm:mb-14">

                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-4">

                        <Diamond
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#0274F5]"
                        />

                        <span>
                            Techliar Process
                        </span>

                    </div>

                    <h2 className="max-w-[640px] text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[50px] md:text-[56px]">
                        A Proven Process. Reliable Result
                    </h2>

                </div>


                {/* MOBILE & TABLET (<1024px) VERTICAL CARDS */}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:hidden">

                    {processSteps.map((step) => {

                        const StepIcon = step.Icon;

                        return (
                            <div
                                key={step.number}
                                className="flex flex-col justify-between min-h-[180px] sm:min-h-[220px] rounded-2xl border border-[#E5E7EB] bg-[#F4F8FC] p-4 sm:p-6 transition-all duration-300"
                            >

                                <div>

                                    {/* ICON & NUMBER */}

                                    <div className="mb-3 flex items-center justify-between sm:mb-5">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0274F5]/10 sm:h-12 sm:w-12">

                                            <StepIcon className="h-5 w-5 text-[#0274F5] sm:h-6 sm:w-6" strokeWidth={1.8} />

                                        </div>

                                        <span className="text-2xl font-bold text-[#0274F5] sm:text-3xl">
                                            {step.number}
                                        </span>

                                    </div>


                                    {/* TITLE */}

                                    <h3 className="text-lg font-medium text-[#111111] sm:text-xl">
                                        {step.title}
                                    </h3>


                                    {/* DESCRIPTION */}

                                    <p className="mt-1.5 text-[13px] font-normal leading-[1.45] text-[#6B7075] sm:mt-2 sm:text-sm sm:leading-[1.55]">
                                        {step.description}
                                    </p>

                                </div>

                            </div>
                        );
                    })}

                </div>


                {/* DESKTOP INTERACTIVE ACCORDION (1024px+) */}

                <div className="hidden w-full gap-3 overflow-hidden lg:flex md:gap-4">

                    {processSteps.map((step, index) => {

                        const isActive = index === activeIndex;
                        const StepIcon = step.Icon;

                        return (
                            <button
                                key={step.number}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                onMouseEnter={() => setActiveIndex(index)}
                                className={`group relative flex h-[360px] sm:h-[390px] md:h-[420px] min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-all duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] ${isActive
                                    ? "flex-[3.5]"
                                    : "flex-[1]"
                                    }`}
                            >

                                {/* INACTIVE BACKGROUND */}

                                <div className="absolute inset-0 bg-[#F4F8FC] transition-opacity duration-700 ease-out" />


                                {/* ACTIVE GRADIENT BACKGROUND */}

                                <div
                                    className={`absolute inset-0 bg-gradient-to-b from-[#0274F5] via-[#2588F3] to-[#7DB5F5] transition-opacity duration-700 ease-out ${isActive ? "opacity-100" : "opacity-0"
                                        }`}
                                />


                                {/* CARD CONTENT CONTAINER */}

                                <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-7">

                                    <div>

                                        {/* ICON & TITLE BAR */}

                                        <div className="flex items-center gap-3">

                                            <div
                                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${isActive
                                                    ? "bg-white/15 backdrop-blur-md border border-white/20 text-white"
                                                    : "bg-[#0274F5]/10 text-[#0274F5]"
                                                    }`}
                                            >

                                                <StepIcon className="h-6 w-6" strokeWidth={1.8} />

                                            </div>


                                            {!isActive && (
                                                <span className="text-xs font-semibold uppercase tracking-wider text-[#0274F5]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    {step.title}
                                                </span>
                                            )}

                                        </div>


                                        {/* EXPANDED TEXT CONTENT WITH SMOOTH FADE & SLIDE */}

                                        <div
                                            className={`transition-all duration-500 ease-out ${isActive
                                                ? "mt-5 opacity-100 translate-y-0 max-h-[220px]"
                                                : "mt-0 opacity-0 -translate-y-2 max-h-0 pointer-events-none overflow-hidden"
                                                }`}
                                        >

                                            <h3 className="text-xl sm:text-2xl md:text-[26px] font-medium tracking-[-0.02em] text-white">
                                                {step.title}
                                            </h3>

                                            <p className="mt-3 max-w-[340px] text-sm sm:text-base font-normal leading-[1.6] text-white/95">
                                                {step.description}
                                            </p>

                                        </div>

                                    </div>


                                    {/* STEP NUMBER */}

                                    <div className="mt-auto pt-4">

                                        <span
                                            className={`block font-semibold leading-none tracking-[-0.04em] transition-all duration-500 ${isActive
                                                ? "text-[44px] sm:text-[56px] md:text-[66px] text-white"
                                                : "text-[32px] sm:text-[42px] md:text-[50px] text-[#0274F5]"
                                                }`}
                                        >
                                            {step.number}
                                        </span>

                                    </div>

                                </div>

                            </button>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}