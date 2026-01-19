import { useAnalysisHistory } from "@/hooks/use-analysis";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Mail, MessageSquare, User, AlertTriangle, ShieldCheck, History as HistoryIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function History() {
  const { data: history, isLoading } = useAnalysisHistory();

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail className="h-4 w-4" />;
      case 'message': return <MessageSquare className="h-4 w-4" />;
      case 'account': return <User className="h-4 w-4" />;
      default: return <HistoryIcon className="h-4 w-4" />;
    }
  };

  const getRiskBadge = (score: number) => {
    let color = "bg-primary/20 text-primary border-primary/20";
    let Icon = ShieldCheck;
    
    if (score > 60) {
      color = "bg-destructive/20 text-destructive border-destructive/20";
      Icon = AlertTriangle;
    } else if (score > 20) {
      color = "bg-yellow-500/20 text-yellow-500 border-yellow-500/20";
      Icon = AlertTriangle;
    }

    return (
      <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border", color)}>
        <Icon className="h-3 w-3" />
        {score}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
          <HistoryIcon className="h-8 w-8 text-primary" />
          Analysis History
        </h1>
        <p className="text-muted-foreground mt-2">
          Review past scans and their risk assessments.
        </p>
      </div>

      <Card className="border-border/50 bg-card/40 backdrop-blur">
        <CardHeader>
          <CardTitle>Recent Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center p-12">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-border/50 hover:bg-transparent">
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Content Snippet</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Risk Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history?.map((item, i) => (
                  <TableRow key={item.id} className="border-border/50 hover:bg-white/5 transition-colors">
                    <TableCell>
                      <motion.div 
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="p-2 rounded-md bg-muted/50 text-muted-foreground"
                      >
                        {getTypeIcon(item.type)}
                      </motion.div>
                    </TableCell>
                    <TableCell className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {item.type}
                    </TableCell>
                    <TableCell className="max-w-md truncate font-medium text-foreground/90">
                      {item.content}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {item.createdAt ? format(new Date(item.createdAt), "MMM d, yyyy HH:mm") : "-"}
                    </TableCell>
                    <TableCell className="text-right">
                      {getRiskBadge(item.riskScore)}
                    </TableCell>
                  </TableRow>
                ))}
                
                {(!history || history.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                      No analysis history found. Start by scanning an email or message.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
