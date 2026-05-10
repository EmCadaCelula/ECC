import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import IndiceEmocional from "./pages/IndiceEmocional";
import PagamentoCancelado from "./pages/PagamentoCancelado";
import PagamentoSucesso from "./pages/PagamentoSucesso";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/indice-emocional"} component={IndiceEmocional} />
      <Route path={"/pagamento/sucesso"} component={PagamentoSucesso} />
      <Route path={"/pagamento/cancelado"} component={PagamentoCancelado} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster
            theme="dark"
            position="top-center"
            toastOptions={{
              style: {
                background: "oklch(0.155 0.015 225)",
                border: "1px solid oklch(0.78 0.13 78 / 0.3)",
                color: "oklch(0.93 0.025 80)",
              },
            }}
          />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
