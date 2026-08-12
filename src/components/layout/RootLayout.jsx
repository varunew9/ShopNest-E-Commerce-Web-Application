import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";
import Notification from "../ui/Notification";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-neutral-950 dark:text-slate-50">
      <Header />
      <Notification />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
