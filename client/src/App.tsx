import { Switch, Route, Router } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Layout } from "@/components/layout/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ModulePage from "@/pages/ModulePage";
import ConceptDetail from "@/pages/ConceptDetail";
import MindmapExplorer from "@/pages/MindmapExplorer";
import SearchResults from "@/pages/SearchResults";

function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/module/:moduleId" component={ModulePage} />
      <Route path="/concept/:conceptId" component={ConceptDetail} />
      <Route path="/mindmap" component={MindmapExplorer} />
      <Route path="/search/:query" component={SearchResults} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <Router hook={useHashLocation}>
            <Layout>
              <AppRouter />
            </Layout>
          </Router>
          <Toaster />
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
