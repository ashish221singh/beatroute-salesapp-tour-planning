import { RouterProvider } from 'react-router';
import { router } from './routes';
import { Toaster } from "sonner";

// Main App Component
export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-center" />
    </>
  );
}
