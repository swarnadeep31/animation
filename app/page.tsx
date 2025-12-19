"use client";
import Image from "next/image";
import { AnimateSharedLayout, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import AnimatedButton from "@/components/ui/animatedButton";
import FeatureList from "@/components/ui/featureList";
import DraggbleCard from "@/components/ui/draggbleCard";
import DismissableAlert from "@/components/ui/dismissableAlert";
import StepSwitch from "@/components/ui/StepSwitch";
import { CollapsibleList } from "@/components/ui/CollapsibleList";
import { LiveBadge } from "@/components/ui/LiveBadge";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center text-2xl gap-5">
      {/* <motion.div 
    initial={{opacity: 0, y: -50 }}
    animate={{opacity: 1, y: 0}}
    transition={{duration: 1.5,ease: "easeInOut"}}
    className="min-h-screen flex justify-center items-center text-6xl">
      <div>Hello world</div>
    </motion.div> */}

      {/* <motion.button 
      whileHover={{scale: 1, y:-2}}
      whileTap={{scale: 0.9, y: 1}}
      transition={{type:"spring",stiffness:300 ,damping: 15}}
      className=" bg-gray-500 rounded">
        gekko
      </motion.button> */}

      {/* <AnimatedButton>Hello</AnimatedButton>
      <AnimatedButton damping={0}>Hero</AnimatedButton> */}

      {/* <FeatureList/> */}

      {/* <DraggbleCard/> */}

      {/* <DismissableAlert/> */}

      {/* <StepSwitch/> */}

      {/* <CollapsibleList/> */}

      {/* <LiveBadge/> */}

    </div>
  );
}
