import { processSteps } from "../constants";
import { motion } from "framer-motion";

const Workflow = ({ id }) => {
    return (
        <div id={id} className="mt-24 border-b border-neutral-300 pb-24 dark:border-neutral-800">
            {/* Header */}
            <div className="text-center mb-16">
                <motion.span
                    className="inline-block bg-brand/10 text-brand-dark dark:text-brand-light border border-brand/25 rounded-full px-4 py-1 text-sm font-medium uppercase tracking-widest mb-4"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false, amount: 0.5 }}
                >
                    Process
                </motion.span>
                <div className="overflow-hidden">
                    <motion.h2
                        className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100"
                        initial={{ x: -100 }}
                        whileInView={{ x: 0 }}
                        transition={{ duration: 0.9 }}
                        viewport={{ once: false, amount: 0.5 }}
                    >
                        How I{" "}
                        <span className="bg-gradient-to-r from-brand-dark to-brand dark:from-brand-glow dark:to-brand text-transparent bg-clip-text">
                            approach work
                        </span>
                    </motion.h2>
                </div>
                <motion.p
                    className="mt-5 max-w-xl mx-auto text-neutral-600 text-lg dark:text-neutral-400"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ once: false, amount: 0.5 }}
                >
                    A repeatable process I've refined across projects — from first idea
                    to shipped product.
                </motion.p>
            </div>

            {/* Steps */}
            <div className="relative max-w-4xl mx-auto overflow-x-clip">
                {/* Vertical line */}
                <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-neutral-300 -translate-x-1/2 hidden sm:block dark:bg-neutral-800" />

                <div className="flex flex-col gap-12">
                    {processSteps.map((step, index) => (
                        <div
                            key={index}
                            className={`relative flex flex-col sm:flex-row items-start gap-6 ${index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                                }`}
                        >
                            {/* Step content */}
                            <motion.div
                                className={`flex-1 p-6 rounded-xl border border-neutral-200 bg-white/80 hover:border-brand/30 transition-colors duration-300 will-change-transform dark:border-neutral-800 dark:bg-neutral-900/50 ${index % 2 === 0
                                        ? "sm:text-right sm:items-end"
                                        : "sm:text-left sm:items-start"
                                    }`}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -48 : 48 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{
                                    duration: 0.65,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                viewport={{ once: true, amount: 0.2 }}
                            >
                                <span className="text-5xl font-black text-neutral-300 leading-none dark:text-neutral-800">
                                    {step.step}
                                </span>
                                <h3 className="text-xl font-semibold mt-2 mb-2 text-neutral-900 dark:text-neutral-100">
                                    {step.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed dark:text-neutral-400">
                                    {step.description}
                                </p>
                            </motion.div>

                            {/* Center dot */}
                            <motion.div
                                className="hidden sm:flex w-5 h-5 rounded-full bg-brand border-4 border-white z-10 flex-shrink-0 mt-8 dark:border-neutral-950"
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                viewport={{ once: true, amount: 0.2 }}
                            />

                            {/* Spacer for opposite side */}
                            <div className="flex-1 hidden sm:block" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Workflow;