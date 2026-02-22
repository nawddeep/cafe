import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import About from './pages/About';
import Menu from './pages/Menu';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Events from './pages/Events';
import FindUs from './pages/FindUs';
import Shipping from './pages/Shipping';
import ReturnsRefunds from './pages/ReturnsRefunds';
import NotFound from './pages/NotFound';
import AuthCallback from './pages/AuthCallback';
import AuthError from './pages/AuthError';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/category/:slug" element={<ShopCategory />} />
          <Route path="/events" element={<Events />} />
          <Route path="/find-us" element={<FindUs />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns-refunds" element={<ReturnsRefunds />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/auth/error" element={<AuthError />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;