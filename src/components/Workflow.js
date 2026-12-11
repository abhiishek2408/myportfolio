import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    n: '1',
    title: 'Understand first',
    text: 'Before touching code: who is this for, and what exactly should happen when they press the button? Most bugs are just unanswered questions from this step.',
    note: 'whiteboard > code editor, at first',
  },
  {
    n: '2',
    title: 'Build the ugly version',
    text: 'Get the whole flow working end to end first — plain, a bit rough. A working skeleton beats three perfect screens that don\'t connect to anything.',
    note: 'pretty comes after "it works"',
  },
  {
    n: '3',
    title: 'Test like a user',
    text: 'Then break it myself before someone else does: empty inputs, slow network, wrong clicks. Fix, write down what broke, and only then polish the looks.',
    note: 'and yes, I test on my own phone',
  },
];

const Workflow = () => {
  return (
    <section className="relative w-full py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-[#bc4420] dark:text-[#e07b4e] mb-3">03 — Process</p>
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
              className="border-t-2 border-[#211a13] dark:border-[#ede5d6] pt-6"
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
