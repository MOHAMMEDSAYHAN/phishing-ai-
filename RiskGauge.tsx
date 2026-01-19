import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

interface RiskGaugeProps {
  score: number; // 0 to 100
  size?: "sm" | "md" | "lg";
}

export function RiskGauge({ score, size = "md" }: RiskGaugeProps) {
  const data = [
    { name: "Score", value: score },
    { name: "Remaining", value: 100 - score },
  ];

  let color = "#10b981"; // green (safe)
  let status = "SAFE";
  
  if (score > 60) {
    color = "#ef4444"; // red (danger)
    status = "CRITICAL";
  } else if (score > 20) {
    color = "#eab308"; // yellow (warning)
    status = "SUSPICIOUS";
  }

  const dimensions = {
    sm: 100,
    md: 200,
    lg: 300,
  };

  const dim = dimensions[size];

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div style={{ width: dim, height: dim / 2 }} className="overflow-hidden relative">
        <ResponsiveContainer width="100%" height={dim}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              startAngle={180}
              endAngle={0}
              innerRadius={dim * 0.35}
              outerRadius={dim * 0.45}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              <Cell key="score" fill={color} style={{ filter: `drop-shadow(0 0 8px ${color}80)` }} />
              <Cell key="remaining" fill="#1e293b" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute bottom-0 left-0 w-full text-center flex flex-col items-center -mb-2">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-bold font-display"
            style={{ color }}
          >
            {score}
          </motion.div>
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest mt-1">Risk Score</span>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <div 
          className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider border"
          style={{ borderColor: `${color}40`, backgroundColor: `${color}10`, color: color }}
        >
          {status}
        </div>
      </div>
    </div>
  );
}
