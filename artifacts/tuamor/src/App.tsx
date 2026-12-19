import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/landing';
import Comece from '@/pages/comece';
import Demanda from '@/pages/demanda';
import Gesto from '@/pages/gesto';
import Vizinhanca from '@/pages/vizinhanca';
import Privacidade from '@/pages/privacidade';
import Termos from '@/pages/termos';
import RaioX from '@/pages/raio-x';
import NossoPorque from '@/pages/nosso-porque';
import Video from '@/pages/video';
import {
  Redirect,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/site">{() => <Redirect to="/" />}</Route>
        <Route path="/comece" component={Comece} />
        <Route path="/gesto" component={Gesto} />
        <Route path="/vizinhanca/:codigo" component={Vizinhanca} />
        <Route path="/privacidade" component={Privacidade} />
        <Route path="/termos" component={Termos} />
        <Route path="/raio-x" component={RaioX} />
        <Route path="/demanda" component={Demanda} />
        <Route path="/nosso-porque" component={NossoPorque} />
        <Route path="/video" component={Video} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
