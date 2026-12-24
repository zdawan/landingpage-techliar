"use client";

import { motion } from "framer-motion";
const stats = [
    {
        value: "100+",
        title: "Products Delivered",
        description: "Successfully engineered and deployed.",
    },
    {
        value: "14+",
        title: "Years of Excellence",
        description: "Building innovative engineering solutions.",
    },
    {
        value: "7+",
        title: "Industries Served",
        description: "Delivering solutions across diverse industries.",
    },
    {
        value: "50+",
        title: "Active Projects",
        description: "Engineered for performance and long-term scale.",
    },
];

export default function AboutStats() {
    return (
        <section className="overflow-hidden bg-white px-6 py-14 sm:py-24 md:px-10 lg:py-28">
            <div className="mx-auto max-w-[1240px]">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mx-auto flex max-w-4xl flex-col items-center text-center"
                >
                    <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#0274F5] sm:mb-4">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2L15.5 8.5L22 12L15.5 15.5L12 22L8.5 15.5L2 12L8.5 8.5L12 2Z" />
                        </svg>
                        <span>Our Impact</span>
                    </div>
                    <h2 className="text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[50px] md:text-[56px]">
                        Engineering built for{" "}
                        <span className="text-[#111111]">real-world impact</span>
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative mt-8 sm:mt-14 lg:mt-20"
                >
                    <svg
                        viewBox="0 0 390 400"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 h-full w-full sm:hidden"
                    >
                        <path
                            d="M-20 95C45 95 85 35 160 60S245 145 330 120C390 102 380 190 320 205S225 160 150 185 35 250-20 275C50 325 110 350 185 322S310 275 410 335"
                            fill="none"
                            stroke="#C9E4FF"
                            strokeWidth="22"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    <svg
                        viewBox="0 0 1160 480"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-[max(100vw,1240px)] max-w-none -translate-x-1/2 lg:block"
                    >
                        <path
                            d="M0 330C130 330 150 90 290 90S440 390 580 390 730 90 870 90s160 240 290 240"
                            fill="none"
                            stroke="#C9E4FF"
                            strokeWidth="26"
                            vectorEffect="non-scaling-stroke"
                        />
                    </svg>

                    <ol className="relative z-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <StatCard key={stat.title} stat={stat} />
                        ))}
                    </ol>
                </motion.div>
            </div>
        </section>
    );
}

function StatCard({ stat }) {
    return (
        <li
            className="flex min-h-[180px] flex-col rounded-3xl border border-[#DDE8F2] bg-white p-3 shadow-[0_8px_24px_rgba(23,54,82,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B8D7F5] hover:shadow-[0_16px_38px_rgba(23,84,138,0.1)] sm:min-h-[220px] sm:p-5 lg:min-h-[240px]"
        >
            <p className="text-[32px] font-semibold leading-none tracking-[-0.055em] text-[#0274F5] sm:text-[48px]">
                {stat.value}
            </p>

            <h3 className="mt-2 text-[16px] font-medium leading-tight tracking-[-0.025em] text-[#111111] sm:mt-3 sm:text-[22px]">
                {stat.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-base">
                {stat.description}
            </p>
        </li>
    );
}
