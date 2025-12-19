import { motion } from "motion/react";

export default function DraggbleCard(){

    return(
        <div>
            <motion.div className="card bg-gray-500 text-xl rounded p-2 text-white" drag 
            dragConstraints = {{left:-130 ,right: 130, top: -40,bottom:40}}
            dragElastic={0.2}
            >
                Drag me!
            </motion.div>
        </div>
    )
}