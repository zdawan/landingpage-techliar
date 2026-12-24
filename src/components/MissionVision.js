"use client";

import { Diamond } from "lucide-react";
import { motion } from "framer-motion";

const missionVision = [
    {
        title: "Mission",
        description:
            "To build innovative engineering and technology solutions that transform complex challenges into practical, reliable and scalable outcomes.",
        background:
            "radial-gradient(circle at 0% 100%, rgba(255, 133, 48, 0.72), transparent 34%), radial-gradient(circle at 92% 0%, rgba(172, 213, 232, 0.78), transparent 48%), linear-gradient(135deg, #dceaf0 0%, #f6f5f0 100%)",
        textColor: "text-[#101418]",
        lineColor: "text-[#26343A]/45",
        dividerColor: "bg-[#1D2A31]/45",
    },
    {
        title: "Vision",
        description:
            "To shape a smarter future through engineering, automation and intelligent technologies that create meaningful impact across industries.",
        background:
            "radial-gradient(circle at 100% 100%, rgba(0, 174, 193, 0.30), transparent 38%), radial-gradient(circle at 12% 0%, rgba(55, 116, 196, 0.42), transparent 48%), linear-gradient(135deg, #10243A 0%, #173B5B 100%)",
        textColor: "text-white",
        lineColor: "text-white/50",
        dividerColor: "bg-white/45",
    },
];

export default function MissionVision() {
    return (
        <section className="bg-white px-6 py-14 sm:py-24 md:px-10 lg:py-32">

            <div className="mx-auto max-w-[1280px]">

                {/* ================= HEADER ================= */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mb-8 flex flex-col items-center text-center sm:mb-12"
                >

                    {/* EYEBROW */}

                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-5">

                        <Diamond
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#0274F5]"
                        />

                        <span>
                            Our Scope
                        </span>

                    </div>


                    {/* HEADING */}

                    <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[50px] md:text-[56px]">
                        Collaboration That Drives Change
                    </h2>

                </motion.div>


                {/* ================= CARDS ================= */}

                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">

                    {missionVision.map((item, index) => (

                        <motion.div
                            key={item.title}
                            initial={{
                                opacity: 0,
                                y: 35,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                margin: "-60px",
                            }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.12,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="group relative flex min-h-[250px] flex-col overflow-hidden rounded-[14px] border border-[#CBD7DC] p-5 shadow-[0_14px_40px_rgba(27,48,60,0.08)] sm:min-h-[350px] sm:p-9 md:p-10"
                            style={{ backgroundImage: item.background }}
                        >

                            <svg
                                aria-hidden="true"
                                viewBox="0 0 180 140"
                                preserveAspectRatio="none"
                                className={`pointer-events-none absolute right-0 top-0 h-36 w-44 transition-transform duration-700 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-44 sm:w-56 ${item.lineColor}`}
                            >
                                <path
                                    d="M24 0 35 14 28 27 44 38 39 52 56 62 52 77 69 86 83 80 94 96 109 89 122 103 137 96 151 110 164 101 180 112"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    vectorEffect="non-scaling-stroke"
                                />
                            </svg>

                            <div className="relative z-10 flex h-full flex-1 flex-col">
                                <h3 className={`text-[34px] font-medium uppercase leading-[0.88] tracking-[-0.065em] sm:text-[54px] md:text-[64px] ${item.textColor}`}>
                                    <span className="block text-[0.68em] tracking-[-0.045em]">Our</span>
                                    {item.title}
                                </h3>

                                <div className={`mt-4 h-px w-full sm:mt-7 ${item.dividerColor}`} />

                                <p className={`mt-auto ml-auto max-w-[430px] pt-4 text-right text-[13px] leading-[1.55] sm:pt-6 sm:text-[15px] md:text-base ${item.title === "Vision" ? "text-white/85" : "text-[#273239]"}`}>
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}