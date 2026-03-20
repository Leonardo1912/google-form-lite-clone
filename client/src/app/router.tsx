import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { HomePage } from '@/pages/home-page';
import { FormBuilderPage } from '@/pages/form-builder-page';
import { FormFillPage } from '@/pages/form-fill-page';
import { FormResponsesPage } from '@/pages/form-responses-page';
import { AppShell } from '@/shared/layout/app-shell';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'forms/new',
        element: <FormBuilderPage />,
      },
      {
        path: 'forms/:id/fill',
        element: <FormFillPage />,
      },
      {
        path: 'forms/:id/responses',
        element: <FormResponsesPage />,
      },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
