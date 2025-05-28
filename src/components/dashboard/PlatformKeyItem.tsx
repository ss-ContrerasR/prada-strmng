'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { KeyIcon } from "@/components/icons";
import { platformContent } from "@/constants/platforms";

export const PlatformKeyItem = ({
  platform,
}: {
  platform: keyof typeof platformContent;
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const { asunto, cuerpo } = platformContent[platform];

  return (
    <motion.div whileHover={{ x: 5 }} className="w-full">
      <div className="p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-200/30 shadow-sm w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg ${
                platform === "Netflix" ? "bg-red-100" : "bg-blue-100"
              }`}
            >
              <KeyIcon className="h-5 w-5 text-slate-700" />
            </div>
            <span className="font-semibold text-slate-700 text-base sm:text-lg">
              {platform}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-600 hover:bg-slate-100/50 px-3 py-1"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "Ocultar" : "Mostrar"}
          </Button>
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-slate-100 space-y-4">
            <section>
              <h4 className="text-sm font-semibold text-purple-600">Asunto</h4>
              <ul className="list-disc list-inside space-y-1">
                {asunto.map((line, i) => (
                  <li key={i} className="text-sm text-slate-600">
                    {line}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4 className="text-sm font-semibold text-purple-600">Cuerpo</h4>
              <ul className="list-disc list-inside space-y-1">
                {cuerpo.map((line, i) => (
                  <li key={i} className="text-sm text-slate-600">
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </motion.div>
  );
};
