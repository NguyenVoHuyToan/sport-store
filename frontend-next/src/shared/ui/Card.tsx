import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  image?: string;
  footer?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  imagePadding?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  image,
  footer,
  className = "",
  onClick,
  imagePadding = true,
}) => {
  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`bg-white rounded-[2.5rem] shadow-xl shadow-neutral-100 border border-neutral-100 overflow-hidden flex flex-col h-full group transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {image && (
        <div className={`relative aspect-[4/5] overflow-hidden bg-neutral-50 ${imagePadding ? 'p-8' : ''}`}>
          <Image
            src={image}
            alt={title || "Card image"}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className={`object-contain transition-transform duration-700 group-hover:scale-110 ${imagePadding ? "p-8" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
        </div>
      )}
      <div className="p-8 flex flex-col flex-grow gap-4">
        <div className="space-y-1">
          {subtitle && (
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">
              {subtitle}
            </p>
          )}
          {title && (
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 group-hover:text-primary transition-colors leading-tight line-clamp-2">
              {title}
            </h3>
          )}
        </div>
        
        <div className="text-neutral-500 font-medium text-sm flex-grow">
          {children}
        </div>
      </div>
      
      {footer && (
        <div className="px-8 pb-8 pt-0 flex items-center justify-between mt-auto">
          {footer}
        </div>
      )}
    </motion.div>
  );
};

export default Card;
