"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Diamond, ArrowUpRight, Car, Sprout, Shield } from "lucide-react";

const projects = [
    {
        id: "01",
        slug: "3-wheeler-vehicle",
        title: "3-Wheeler Vehicle",
        description: "Building innovative solutions for next-generation mobility.",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1600&auto=format&fit=crop&q=80",
        icon: Car,
    },
    {
        id: "02",
        slug: "coconut-harvester",
        title: "Coconut Harvester",
        description: "Building innovative solutions for smarter agriculture.",
        image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&auto=format&fit=crop&q=80",
        icon: Sprout,
    },
    {
        id: "03",
        slug: "defense-vehicle",
        title: "Defense Vehicle",
        description: "Building innovative solutions for advanced mobility.",
        image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1600&auto=format&fit=crop&q=80",
        icon: Shield,
    },
];

export default function RecentProjects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [hasManualSelection, setHasManualSelection] = useState(false);
    const tabRefs = useRef([]);
    const tabListRef = useRef(null);

    useEffect(() => {
        if (hasManualSelection) {
            return undefined;
        }

        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % projects.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [hasManualSelection]);

    const centerTab = (index) => {
        const tabList = tabListRef.current;
        const tab = tabRefs.current[index];

        if (!tabList || !tab) {
            return;
        }

        const tabListRect = tabList.getBoundingClientRect();
        const tabRect = tab.getBoundingClientRect();
        const targetLeft = tabList.scrollLeft
            + tabRect.left
            - tabListRect.left
            - (tabList.clientWidth - tab.clientWidth) / 2;
        const maxLeft = tabList.scrollWidth - tabList.clientWidth;

        tabList.scrollTo({
            left: Math.max(0, Math.min(targetLeft, maxLeft)),
            behavior: "smooth",
        });
    };

    const handleTabClick = (index) => {
        setHasManualSelection(true);
        setActiveIndex(index);
        centerTab(index);
    };

    const handleTabKeyDown = (event, index) => {
        let nextIndex;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % projects.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + projects.length) % projects.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = projects.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        setHasManualSelection(true);
        setActiveIndex(nextIndex);
        tabRefs.current[nextIndex]?.focus({ preventScroll: true });
        centerTab(nextIndex);
    };

    const activeProject = projects[activeIndex];

    return (
        <section className="bg-white px-6 py-14 sm:py-24 md:px-10 lg:py-32">

            <div className="mx-auto max-w-[1280px]">

                {/* ================= HEADER ================= */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{
                        once: true,
                        margin: "-80px",
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mb-8 flex flex-col items-center text-center sm:mb-12"
                >

                    {/* EYEBROW */}

                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-4">

                        <Diamond
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#0274F5]"
                        />

                        <span>
                            Results
                        </span>

                    </div>


                    {/* HEADING */}

                    <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[50px] md:text-[56px]">
                        Our Recent Projects
                    </h2>

                </motion.div>


                {/* ================= PROJECT TABS ================= */}

                <div className="mb-7 flex justify-center w-full px-2 sm:mb-10 sm:px-0">

                    <div
                        role="tablist"
                        aria-label="Recent projects"
                        aria-orientation="horizontal"
                        ref={tabListRef}
                        className="recent-project-tabs flex w-full max-w-[380px] items-center justify-start gap-1.5 overflow-x-auto rounded-full border border-black/5 bg-[#F3F2EE] p-1.5 shadow-inner sm:w-auto sm:max-w-none sm:justify-center sm:overflow-visible sm:p-2"
                    >

                        {projects.map((project, index) => {

                            const isActive = index === activeIndex;
                            const Icon = project.icon;

                            return (
                                <button
                                    key={project.id}
                                    type="button"
                                    id={`recent-project-tab-${project.id}`}
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-controls="recent-project-panel"
                                    tabIndex={isActive ? 0 : -1}
                                    ref={(element) => {
                                        tabRefs.current[index] = element;
                                    }}
                                    onClick={() => handleTabClick(index)}
                                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                                    onFocus={() => setHasManualSelection(true)}
                                    className={`
                                        relative flex w-auto shrink-0 items-center justify-center gap-2 rounded-full
                                        px-3 py-2.5 text-[13px] font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0274F5] focus-visible:ring-offset-2
                                        sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm
                                        ${isActive
                                            ? "text-[#111111]"
                                            : "text-[#666B70] hover:text-[#111111]"
                                        }
                                    `}
                                >

                                    {/* ACTIVE PILL BACKGROUND */}

                                    {isActive && (
                                        <motion.div
                                            layoutId="activeProjectTab"
                                            className="absolute inset-0 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
                                            transition={{
                                                type: "spring",
                                                stiffness: 400,
                                                damping: 30,
                                            }}
                                        />
                                    )}


                                    {/* ICON & TITLE ONLY */}

                                    <span className="relative z-10 flex items-center gap-2.5">

                                        <Icon
                                            className={`
                                                h-4.5 w-4.5 transition-colors
                                                ${isActive
                                                    ? "text-[#0274F5]"
                                                    : "text-[#8E9398]"
                                                }
                                            `}
                                        />

                                        <span className="whitespace-nowrap font-medium text-[13px] sm:text-base">
                                            {project.title}
                                        </span>

                                    </span>

                                </button>
                            );
                        })}

                    </div>

                </div>


                {/* ================= PROJECT IMAGE ================= */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        margin: "-50px",
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    id="recent-project-panel"
                    role="tabpanel"
                    aria-labelledby={`recent-project-tab-${activeProject.id}`}
                    className="relative h-[280px] overflow-hidden rounded-[20px] bg-[#EAF1F7] sm:h-[460px] md:h-[540px]"
                >

                    <AnimatePresence mode="wait">

                        <motion.img
                            key={activeProject.id}
                            src={activeProject.image}
                            alt={activeProject.title}
                            initial={{
                                opacity: 0,
                                scale: 1.04,
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 1.02,
                            }}
                            transition={{
                                duration: 0.7,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                    </AnimatePresence>


                    {/* IMAGE OVERLAY */}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />


                    {/* PROJECT INFO */}

                    <motion.div
                        key={`info-${activeProject.id}`}
                        initial={{
                            opacity: 0,
                            y: 15,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.5,
                            delay: 0.15,
                        }}
                        className="absolute bottom-4 left-4 right-4 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8"
                    >

                        <div>

                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-sm">
                                Project {activeProject.id}
                            </span>

                            <h3 className="mt-1 text-[24px] font-medium tracking-[-0.035em] text-white sm:text-[34px] md:text-[40px]">
                                {activeProject.title}
                            </h3>

                        </div>


                        {/* PROJECT ARROW */}

                        <Link
                            href={`/projects/${activeProject.slug}`}
                            className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-all duration-300 hover:scale-110 hover:bg-[#0274F5] hover:text-white sm:h-12 sm:w-12"
                            aria-label={`View ${activeProject.title}`}
                        >
                            <ArrowUpRight
                                size={20}
                                strokeWidth={2}
                                className="transition-transform duration-300 group-hover:rotate-[-8deg]"
                            />
                        </Link>

                    </motion.div>

                </motion.div>

            </div>

        </section>
    );
}