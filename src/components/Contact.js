import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedinIn, FaArrowDown } from 'react-icons/fa';

const EMAIL = 'abhishekydv2408@gmail.com';

const contactItems = [
  { icon: <FaEnvelope />, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <FaPhoneAlt />, label: 'Phone', value: '+91 93059 63544', href: 'tel:+919305963544' },
  { icon: <FaMapMarkerAlt />, label: 'Based in', value: 'Ghazipur, UP · currently Punjab (LPU)' },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from your portfolio — ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n— ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const inputCls =
    'w-full bg-transparent border-b border-[#cbbb9d] dark:border-[#3b332a] py-2.5 text-[16px] text-[#211a13] dark:text-[#ede5d6] placeholder-[#a99c86] dark:placeholder-[#6f6455] focus:outline-none focus:border-[#bc4420] dark:focus:border-[#e07b4e] transition-colors';

  return (
    <section className="relative w-full py-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#211a13] dark:text-[#ede5d6]">
            Say hello
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#6f6455] dark:text-[#a79b89] max-w-xl">
            Have a question about my work, an internship opportunity or a project idea?
            Send me a message and I&apos;ll get back to you, usually within a day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* direct details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="flex h-full flex-col rounded-lg border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] p-5 sm:p-7 shadow-[0_10px_30px_rgba(33,26,19,0.06)]">
              {contactItems.map((item) => {
                const inner = (
                  <>
                    <span className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md border border-[#ddd2bd] dark:border-[#3b332a] text-[#bc4420] dark:text-[#e07b4e] text-base">
                      {item.icon}
                    </span>
                    <span>
                      <span className="block font-label text-[10px] text-[#6f6455] dark:text-[#a79b89] mb-1">{item.label}</span>
                      <span className="block text-[16px] font-medium text-[#211a13] dark:text-[#ede5d6] break-all">
                        {item.value}
                      </span>
                    </span>
                  </>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 py-5 border-t border-[#ddd2bd] dark:border-[#3b332a] no-underline group"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.label} className="flex items-center gap-4 py-5 border-t border-[#ddd2bd] dark:border-[#3b332a]">
                    {inner}
                  </div>
                );
              })}
              <div className="mt-auto py-5 border-t border-b border-[#ddd2bd] dark:border-[#3b332a] flex items-center gap-2.5">
                <a
                  href="https://github.com/abhiishek2408"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[#211a13]/25 dark:border-[#ede5d6]/25 text-[#211a13] dark:text-[#ede5d6] hover:bg-[#211a13] hover:text-[#f6f1e7] dark:hover:bg-[#ede5d6] dark:hover:text-[#171310] transition-all"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/abhishek-yadav-829212257/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[#211a13]/25 dark:border-[#ede5d6]/25 text-[#211a13] dark:text-[#ede5d6] hover:bg-[#211a13] hover:text-[#f6f1e7] dark:hover:bg-[#ede5d6] dark:hover:text-[#171310] transition-all"
                >
                  <FaLinkedinIn />
                </a>
                <span className="inline-flex items-center gap-1.5 font-hand text-xl text-[#bc4420] dark:text-[#e07b4e] ml-2 -rotate-1">
                  Find me online <FaArrowDown className="text-xs" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* form — opens the visitor's mail app, no black hole */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-[#ddd2bd] dark:border-[#3b332a] bg-white dark:bg-[#211b16] p-7 sm:p-9 shadow-[0_10px_30px_rgba(33,26,19,0.06)]"
            >
              <p className="font-display text-2xl font-semibold text-[#211a13] dark:text-[#ede5d6] mb-1">
                Or drop a message
              </p>
              <p className="text-sm text-[#6f6455] dark:text-[#a79b89] mb-8">
                Your email app will open with your message and contact details filled in.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label htmlFor="c-name" className="font-label text-[10px] text-[#6f6455] dark:text-[#a79b89]">
                    Your name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="font-label text-[10px] text-[#6f6455] dark:text-[#a79b89]">
                    Your email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="mt-7">
                <label htmlFor="c-msg" className="font-label text-[10px] text-[#6f6455] dark:text-[#a79b89]">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows="4"
                  required
                  placeholder="Hi Abhishek, I saw your LibriTrack project and…"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputCls} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="mt-9 inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-[#211a13] dark:bg-[#ede5d6] text-[#f6f1e7] dark:text-[#171310] font-semibold text-[15px] hover:bg-[#bc4420] dark:hover:bg-[#e07b4e] hover:text-white transition-colors"
              >
                <FaPaperPlane className="text-xs" /> Send message
              </button>

              {sent && (
                <p className="mt-5 font-hand text-xl text-[#bc4420] dark:text-[#e07b4e] -rotate-1 origin-left">
                  Opening your mail app… if nothing happened, just write to {EMAIL} directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
