import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "@shared/routes";
import { useAnalyzeMessage } from "@/hooks/use-analysis";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AnalysisResultCard } from "@/components/AnalysisResultCard";
import { MessageSquare, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = api.analyze.message.input;

export default function MessageAnalysis() {
  const { mutate, isPending, data: result } = useAnalyzeMessage();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
      platform: "general",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate(values);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
          <MessageSquare className="h-8 w-8 text-primary" />
          Message Analysis
        </h1>
        <p className="text-muted-foreground mt-2">
          Scan SMS, WhatsApp, or DM content for smishing attempts and malicious intent.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div 
          className="lg:col-span-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card className="border-border/50 bg-card/40 backdrop-blur">
            <CardHeader>
              <CardTitle>Message Details</CardTitle>
              <CardDescription>Select platform and paste message content.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="platform"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Platform Source</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-black/20 border-border/50">
                              <SelectValue placeholder="Select a platform" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="general">General / Unknown</SelectItem>
                            <SelectItem value="sms">SMS / Text</SelectItem>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            <SelectItem value="instagram">Instagram DM</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="text"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message Content *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="e.g. 'Your delivery attempt failed. Click here to reschedule: http://bit.ly/sx82s'" 
                            className="h-32 font-mono text-sm bg-black/20" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={isPending}
                    className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12 mt-4 transition-all"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Scanning...
                      </>
                    ) : (
                      <>
                        Detect Threats <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>

        <div className="lg:col-span-2 space-y-6">
          {result && <AnalysisResultCard result={result} />}
          
          {!result && (
            <div className="h-full flex items-center justify-center p-8 border-2 border-dashed border-border/30 rounded-lg bg-white/5">
              <div className="text-center text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>Results will appear here after analysis</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
