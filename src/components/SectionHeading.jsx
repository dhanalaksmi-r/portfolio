import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={align === 'center' ? 'mb-14 text-center' : 'mb-14'}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading">{title}</h2>
    </motion.header>
  );
}
