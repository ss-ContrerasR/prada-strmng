'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';

interface ToastProps {
  show: boolean;
  type: 'success' | 'error';
  message: string;
}

export const Toast = ({ show, type, message }: ToastProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-lg border
            ${type === 'success'
              ? 'bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-100 border-green-300'
              : 'bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-100 border-red-300'
            }`}
        >
          <div className="flex items-center gap-2 text-sm font-medium">
            {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
            {message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
