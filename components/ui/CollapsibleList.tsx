import React, { useState } from 'react'
import { motion } from 'motion/react'

export function CollapsibleList() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const items = [1, 2, 3];
  return (
    <div className="list">
      {items.map((id) => (
        <motion.div
          key={id}
          layout
          onClick={() => setExpanded((prev) => (prev === id ? null : id))}
          className="list-item "
        >
          <h1>Item {id}</h1>
          {expanded === id && (
            <motion.p layout>
              This section expands and contracts with a layout animation.{" "}
            </motion.p>
          )}
        </motion.div>
      ))}
    </div>
  );
}


