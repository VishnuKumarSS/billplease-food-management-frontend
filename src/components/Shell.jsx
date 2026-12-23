import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";

/** The window every signed-in page sits in. Wide screens show the tinted page around it. */
const Shell = () => (
  <div className="relative flex min-h-screen flex-col">
    <i className="absolute inset-x-0 top-[70px] border-t max-xl:hidden" aria-hidden="true" />
    <div className="relative mx-auto flex w-full max-w-[1200px] flex-1 flex-col border-foreground bg-background xl:border-x-2">
      <Navbar />
      <Outlet />
      <i className="hatch absolute bottom-0 left-full top-24 ml-0.5 w-5 max-xl:hidden" aria-hidden="true" />
    </div>
  </div>
);

export default Shell;
