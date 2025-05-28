import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (
  <motion.div whileHover={{ scale: 1.02 }}>
    <Card className="bg-gradient-to-br from-white/80 to-white/20 backdrop-blur-sm border border-slate-200/30 shadow-xl hover:shadow-2xl transition-all">
      <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0">
        <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-purple-600 bg-clip-text text-transparent">
          {value}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);