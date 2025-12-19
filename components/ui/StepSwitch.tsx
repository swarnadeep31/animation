"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./button";

export default function StepSwitch() {
  const [step, setStep] = useState(1);
  return (
    <div>
      <Button onClick={() => setStep((s) => (s === 1 ? 2: 1))}> Toggle Aleart</Button>
      <AnimatePresence mode= "wait">
        {step === 1 && (
          <motion.div
          key="step1"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="step-card text-xl flex items-center justify-center">
            Step one
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
          key="step2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="step-card text-xl flex items-center justify-center">
            Step two
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
