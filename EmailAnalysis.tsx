import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "@shared/routes";
import { useAnalyzeEmail } from "@/hooks/use-analysis";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AnalysisResultCard } from "@/components/AnalysisResultCard";
import { Mail, Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = api.analyze.email.input;

export default function EmailAnalysis() {
  const { mutate, isPending, data: result } = useAnalyzeEmail();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sender: "",
      subject: "",
      body: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate(values);
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
          <Mail className="h-8 w-8 text-primary" />
          Email Analysis
        </h1>
        <p className="text-muted-foreground mt-2">
          Analyze email headers and content for phishing indicators, malicious links, and social engineering patterns.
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
              <CardTitle>Email Content</CardTitle>
              <CardDescription>Paste the email details below for scanning.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="sender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sender Address (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="suspicious@domain.com" {...field} className="font-mono bg-black/20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject Line (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="Urgent: Account Verification Required" {...field} className="bg-black/20" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="body"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Body *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Paste the full email content here..." 
                            className="h-40 font-mono text-sm bg-black/20" 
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
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Run Analysis <ArrowRight className="ml-2 h-4 w-4" />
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
                <Mail className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>Results will appear here after analysis</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
