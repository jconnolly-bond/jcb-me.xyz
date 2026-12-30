import { ErrorBoundary } from "react-error-boundary";

import InteractiveNav from "@/app/components/nav/interactive-nav";
import NavMenu from "@/app/components/nav/nav-menu";

const Home = () => (
  <ErrorBoundary fallbackRender={NavMenu}>
    <InteractiveNav />
  </ErrorBoundary>
);

export default Home;