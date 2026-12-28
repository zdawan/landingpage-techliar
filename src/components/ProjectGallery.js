"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Diamond, Expand, Play, X } from "lucide-react";

export default function ProjectGallery({ images = [], title = "Project Highlights" }) {
    const [activeIndex, setActiveIndex] = useState(null);
    const closeButtonRef = useRef(null);
    const tileButtonRefs = useRef([]);
    const previousIndexRef = useRef(null);

    const isLightboxOpen = activeIndex !== null;

    useEffect(() => {
        if (!isLightboxOpen) {
            return undefined;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveIndex(null);
            } else if (event.key === "ArrowRight") {
                setActiveIndex((current) => (current + 1) % images.length);
            } else if (event.key === "ArrowLeft") {
                setActiveIndex((current) => (current - 1 + images.length) % images.length);
            } else if (event.key === "Tab") {
                const focusableElements = Array.from(
                    document.querySelectorAll("[data-project-lightbox] button, [data-project-lightbox] video[controls]")
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (event.shiftKey && document.activeElement === firstElement) {
                    event.preventDefault();
                    lastElement?.focus();
                } else if (!event.shiftKey && document.activeElement === lastElement) {
                    event.preventDefault();
                    firstElement?.focus();
                }
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isLightboxOpen, images.length]);

    useEffect(() => {
        if (activeIndex === null && previousIndexRef.current !== null) {
            tileButtonRefs.current[previousIndexRef.current]?.focus();
        }

        previousIndexRef.current = activeIndex;
    }, [activeIndex]);

    if (!images || images.length === 0) return null;

    const openLightbox = (index) => {
        previousIndexRef.current = index;
        setActiveIndex(index);
    };

    const closeLightbox = () => setActiveIndex(null);

    const activeMedia = activeIndex === null ? null : images[activeIndex];
    const activeMediaIsVideo = activeMedia
        ? /\.(mp4|webm|mov)(?:$|[?#])/i.test(activeMedia)
        : false;

    return (
        <>
            <section className="bg-white px-6 py-12 sm:py-20 md:px-10 lg:py-28">
                <div className="mx-auto max-w-[1280px]">
                {/* SECTION HEADER MATCHING ENGINEERING PROCESS STYLE */}
                <div className="mb-8 flex flex-col items-center text-center sm:mb-14">
                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#6B7075] sm:mb-4">
                        <Diamond
                            size={14}
                            strokeWidth={1.5}
                            className="text-[#0274F5]"
                        />
                        <span>Project Gallery</span>
                    </div>

                    <h2 className="max-w-[680px] text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-[#111111] sm:text-[46px] md:text-[52px]">
                        Visual & Engineering Highlights
                    </h2>
                </div>

                {/* GRID GALLERY LAYOUT */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                    {images.map((imgSrc, index) => {
                        const isFeatured = index === 0 && images.length >= 3;
                        const isVideo = /\.(mp4|webm|mov)(?:$|[?#])/i.test(imgSrc);

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{
                                    duration: 0.6,
                                    delay: Math.min(index * 0.04, 0.28),
                                    ease: [0.25, 1, 0.3, 1],
                                }}
                                className={`group relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F4F8FC] shadow-sm transition-all duration-500 hover:shadow-xl hover:border-[#0274F5]/30 ${
                                    isFeatured
                                        ? "aspect-[16/10] sm:col-span-2 sm:aspect-[16/9]"
                                        : "aspect-[16/10] sm:aspect-[4/3]"
                                }`}
                            >
                                <button
                                    ref={(element) => {
                                        tileButtonRefs.current[index] = element;
                                    }}
                                    type="button"
                                    onClick={() => openLightbox(index)}
                                    aria-label={`Open ${title} highlight ${index + 1}${isVideo ? ", video" : ""}`}
                                    className="absolute inset-0 h-full w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#0274F5]"
                                >
                                    {isVideo ? (
                                        <>
                                            <video
                                                src={imgSrc}
                                                aria-hidden="true"
                                                muted
                                                playsInline
                                                preload="metadata"
                                                className="h-full w-full object-cover"
                                            />
                                            <span className="absolute inset-0 flex items-center justify-center">
                                                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#0274F5] shadow-lg">
                                                    <Play size={22} fill="currentColor" />
                                                </span>
                                            </span>
                                        </>
                                    ) : (
                                        <img
                                            src={imgSrc}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.3,1)] group-hover:scale-105"
                                        />
                                    )}

                                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                        <Expand size={16} />
                                    </span>

                                    <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end bg-gradient-to-t from-black/65 to-transparent p-5 pt-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                                        <span className="rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/95 backdrop-blur-md">
                                            View {index + 1} • {title}
                                        </span>
                                    </span>
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
                </div>
            </section>

            {isLightboxOpen && typeof document !== "undefined" &&
                createPortal(
                    <motion.div
                        data-project-lightbox
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} gallery viewer`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeLightbox();
                            }
                        }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={closeLightbox}
                            aria-label="Close gallery viewer"
                            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <X size={22} />
                        </button>

                        <button
                            type="button"
                            onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                            aria-label="Previous gallery item"
                            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:h-12 sm:w-12"
                        >
                            <ArrowLeft size={20} />
                        </button>

                        <div className="flex h-full w-full items-center justify-center pb-12 pt-14">
                            <AnimatePresence mode="wait" initial={false}>
                                {activeMediaIsVideo ? (
                                    <motion.video
                                        key={activeMedia}
                                        src={activeMedia}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.25 }}
                                        className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
                                    />
                                ) : (
                                    <motion.img
                                        key={activeMedia}
                                        src={activeMedia}
                                        alt={`${title} highlight ${activeIndex + 1}`}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        transition={{ duration: 0.25 }}
                                        className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
                                    />
                                )}
                            </AnimatePresence>
                        </div>

                        <button
                            type="button"
                            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                            aria-label="Next gallery item"
                            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:h-12 sm:w-12"
                        >
                            <ArrowRight size={20} />
                        </button>

                        <p aria-live="polite" className="absolute bottom-4 left-0 right-0 text-center text-sm font-medium text-white/80">
                            {activeIndex + 1} / {images.length} <span className="px-1.5 text-white/40">•</span> {title}
                        </p>
                    </motion.div>,
                    document.body
                )}
        </>
    );
}
