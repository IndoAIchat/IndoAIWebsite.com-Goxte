import { SiteLayout } from '@/components/SiteLayout';
import { ThemeProvider } from '@/theme';
import { RouterProvider } from '@/lib/router';
import { getRoute } from '@/routes';

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <SiteLayout>{getRoute()}</SiteLayout>
      </RouterProvider>
    </ThemeProvider>
  );
}
