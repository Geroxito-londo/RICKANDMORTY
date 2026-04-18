import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

type ResourceGridProps<Item> = {
  items: Item[]
  getKey: (item: Item) => string | number
  renderItem: (item: Item) => ReactNode
}

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function ResourceGrid<Item>({
  getKey,
  items,
  renderItem,
}: ResourceGridProps<Item>) {
  return (
    <motion.ul
      initial="hidden"
      animate="show"
      variants={listVariants}
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {items.map((item) => (
        <motion.li key={getKey(item)} variants={itemVariants}>
          {renderItem(item)}
        </motion.li>
      ))}
    </motion.ul>
  )
}
