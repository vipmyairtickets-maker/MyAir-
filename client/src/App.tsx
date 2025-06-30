import { Outlet } from "react-router-dom";
import Header from "@/components/navigations/header";
import Footer from "@/components/navigations/footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
