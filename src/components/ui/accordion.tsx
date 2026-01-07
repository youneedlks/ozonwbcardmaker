"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  isOpen?: boolean
  onToggle?: () => void
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ title, children, isOpen = false, onToggle }, ref) => {
    return (
      <div
        ref={ref}
        className="border-b border-white/10 last:border-b-0"
      >
        <button
          onClick={onToggle}
          className="flex items-center justify-between w-full py-4 text-left group"
        >
          <span className="text-white font-medium group-hover:text-indigo-400 transition-colors">
            {title}
          </span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          </motion.div>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pb-4 text-slate-400 text-sm leading-relaxed">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }
)
AccordionItem.displayName = "AccordionItem"

interface AccordionProps {
  children: React.ReactNode
  className?: string
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ children, className }, ref) => {
    return (
      <div ref={ref} className={cn("", className)}>
        {children}
      </div>
    )
  }
)
Accordion.displayName = "Accordion"

export { Accordion, AccordionItem }
