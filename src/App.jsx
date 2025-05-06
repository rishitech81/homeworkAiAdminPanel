import { ToastProvider } from "./components/toast/ToastContainer";
import { AuthProvider } from "./hooks/auth/Auth";
import { BaseRouting } from "./routing/BaseRouting";

export const App = () => {
  return (
    <>
      <AuthProvider>
        <BaseRouting />
        <ToastProvider />
      </AuthProvider>

    </>
  );
}