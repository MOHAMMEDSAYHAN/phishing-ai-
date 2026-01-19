import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { Sidebar } from "@/components/Sidebar";
import Dashboard from "@/pages/Dashboard";
import EmailAnalysis from "@/pages/EmailAnalysis";
import MessageAnalysis from "@/pages/MessageAnalysis";
import AccountAnalysis from "@/pages/AccountAnalysis";
import AIChat from "@/pages/AIChat";
import History from "@/pages/History";
import NotFound from "@/pages/not-found";
import { AnimatePresence, motion } from "framer-motion";

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/">
          <PageTransition>
            <Dashboard />
          </PageTransition>
        </Route>
        <Route path="/email">
          <PageTransition>
            <EmailAnalysis />
          </PageTransition>
        </Route>
        <Route path="/message">
          <PageTransition>
            <MessageAnalysis />
          </PageTransition>
        </Route>
        <Route path="/account">
          <PageTransition>
            <AccountAnalysis />
          </PageTransition>
        </Route>
        <Route path="/chat">
          <PageTransition>
            <AIChat />
          </PageTransition>
        </Route>
        <Route path="/history">
          <PageTransition>
            <History />
          </PageTransition>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

// Wrapper for page transitions
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          <Router />
        </main>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
