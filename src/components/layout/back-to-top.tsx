"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa6";

// Hvor langt ned (i piksler) man må scrolle før knappen vises
const SHOW_AFTER_PX = 600;

export function BackToTop() {
    const [visible, setVisible] = useState(false);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    type='button'
                    onClick={scrollToTop}
                    aria-label='Til toppen av siden'
                    title='Til toppen'
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className='fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-signal text-fjord-deep shadow-lg shadow-fjord-deep/20 transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:bottom-8 sm:right-8'
                >
                    <FaArrowUp size={18} aria-hidden='true' />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
