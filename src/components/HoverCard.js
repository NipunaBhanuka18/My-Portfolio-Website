'use client';

import { motion } from 'framer-motion';

const spring = { type: 'spring', stiffness: 380, damping: 26 };

/** Small client island: a card with a tactile spring lift. Server components pass children through. */
export default function HoverCard({ as = 'article', className = '', children, ...props }) {
  const Tag = motion[as] ?? motion.article;
  return (
    <Tag whileHover={{ y: -3 }} transition={spring} className={className} {...props}>
      {children}
    </Tag>
  );
}
