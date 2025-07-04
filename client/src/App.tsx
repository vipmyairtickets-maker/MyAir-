import { Outlet } from "react-router-dom";
import Header from "@/components/navigations/header";
import Footer from "@/components/navigations/footer";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
        <Toaster />
      </main>
      <Footer />
    </div>
  );
}

export default App;
