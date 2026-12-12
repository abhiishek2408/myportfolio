import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    n: '1',
    title: 'Understand first',
    text: 'I start by figuring out who will use a feature and what should happen when they use it. Writing down the flow helps me spot gaps before I start coding.',
    note: 'Understand the flow first',
  },
  {
    n: '2',
    title: 'Get the main flow working',
    text: 'I build a simple version that works from start to finish, then improve the interface and fill in the details.',
    note: 'Then polish the details',
  },
  {
    n: '3',
    title: 'Test like a user',
    text: 'I check how it handles empty inputs, slow responses and common mistakes. Then I fix what I find and test the flow again.',
    note: 'Check the edge cases',
  },
];

const Workflow = () => {
  return (
    <section className="relative w-full pt-8 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
            How I usually work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="rounded-xl border border-[#cbbb9d] dark:border-[#514537] bg-white/70 dark:bg-[#211b16]/60 p-6 shadow-[0_8px_24px_rgba(33,26,19,0.06)] hover:border-[#bc4420]/70 dark:hover:border-[#e07b4e]/70 transition-colors"
            >
              <span className="font-display italic text-5xl text-[#bc4420] dark:text-[#e07b4e]">{step.n}</span>
              <h3 className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6] mt-4 mb-3">
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#6f6455] dark:text-[#a79b89]">{step.text}</p>
              <p className="font-hand text-xl text-[#bc4420] dark:text-[#e07b4e] mt-4 -rotate-1 origin-left">
                {step.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
