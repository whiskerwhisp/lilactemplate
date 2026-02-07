"use client";

import { motion } from "framer-motion";

export const FadeInStagger = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.2 }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export const FadeIn = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

