import { useEffect, useRef, useState } from "react";
import { useChatHistory, useSendMessage } from "@/hooks/use-chat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bot, User, Send, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function AIChat() {
  const { data: messages = [], isLoading } = useChatHistory();
  const { mutate: sendMessage, isPending } = useSendMessage();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-display font-bold text-white flex items-center gap-3">
          <Bot className="h-8 w-8 text-primary" />
          Security AI Assistant
        </h1>
        <p className="text-muted-foreground mt-2">
          Ask questions about phishing patterns, cybersecurity best practices, or specific threat indicators.
        </p>
      </div>

      <Card className="flex-1 flex flex-col border-border/50 bg-card/40 backdrop-blur overflow-hidden relative">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative z-10" ref={scrollRef}>
          {isLoading && (
            <div className="flex justify-center p-4">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          )}

          {!isLoading && messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
              <Bot className="h-16 w-16 mb-4" />
              <p>No messages yet. Start a conversation.</p>
            </div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id || i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === "user" ? "ml-auto" : "mr-auto"
                )}
              >
                {msg.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                
                <div
                  className={cn(
                    "p-4 rounded-lg text-sm leading-relaxed shadow-md",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground border border-white/10 rounded-bl-none"
                  )}
                >
                  {msg.content}
                </div>

                {msg.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center border border-white/10 shrink-0">
                    <User className="h-4 w-4 text-white" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isPending && (
             <div className="flex gap-4 max-w-[85%] mr-auto">
               <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted p-4 rounded-lg rounded-bl-none border border-white/10 flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-75" />
                  <div className="w-2 h-2 bg-primary/50 rounded-full animate-bounce delay-150" />
                </div>
             </div>
          )}
        </div>

        <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md z-10">
          <form onSubmit={handleSend} className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your security question..."
              className="flex-1 bg-black/20 border-white/10 focus:border-primary/50 focus:ring-primary/20"
              disabled={isPending}
            />
            <Button 
              type="submit" 
              disabled={!input.trim() || isPending}
              className="bg-primary hover:bg-primary/90 text-black px-6"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
