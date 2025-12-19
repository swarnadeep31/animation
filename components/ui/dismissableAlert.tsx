"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./button";

export default function DismissableAlert() {
  const [oprn, setOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setOpen((o) => !o)}> Toggle Aleart</Button>
      <AnimatePresence >
        {oprn && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="alert">
            This is an animation alert
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
