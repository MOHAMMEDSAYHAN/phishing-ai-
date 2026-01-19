import { AnalysisResult } from "@shared/schema";
import { RiskGauge } from "./RiskGauge";
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  ChevronRight,
  Shield
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

interface AnalysisResultCardProps {
  result: AnalysisResult;
}

export function AnalysisResultCard({ result }: AnalysisResultCardProps) {
  const details = result.details as any;
  const flags = details.flags || [];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-border/50 bg-card/40 backdrop-blur-md overflow-hidden">
        <div className={`h-1 w-full ${
          result.riskScore > 60 ? 'bg-destructive' : 
          result.riskScore > 20 ? 'bg-yellow-500' : 'bg-primary'
        }`} />
        
        <div className="grid md:grid-cols-3 gap-6 p-6">
          {/* Left: Gauge */}
          <div className="flex items-center justify-center border-r border-border/30 md:pr-6">
            <RiskGauge score={result.riskScore} />
          </div>

          {/* Center: Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-display font-bold text-white mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Analysis Report
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed border-l-2 border-primary/20 pl-4">
                {details.explanation || "Analysis completed based on security heuristics and pattern matching."}
              </p>
            </div>

            {flags.length > 0 && (
              <div>
                <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-3">Detected Flags</h4>
                <div className="grid gap-3">
                  {flags.map((flag: string, i: number) => (
                    <div 
                      key={i} 
                      className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                    >
                      <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                      <span className="text-sm text-destructive-foreground">{flag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {flags.length === 0 && (
              <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <CheckCircle className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold text-primary">No Threats Detected</p>
                  <p className="text-sm text-muted-foreground">This content appears safe based on current parameters.</p>
                </div>
              </div>
            )}
            
            <div className="pt-4 border-t border-border/30 flex justify-between text-xs text-muted-foreground font-mono">
              <span>ID: {result.id}</span>
              <span>{result.createdAt ? format(new Date(result.createdAt), "PPpp") : "Just now"}</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
