import Layout from "@/components/Layout";
import About from "@/pages/About";
import Admin from "@/pages/Admin";
import Brands from "@/pages/Brands";
import Contact from "@/pages/Contact";
import Home from "@/pages/Home";
import Industries from "@/pages/Industries";
import Products from "@/pages/Products";
import Services from "@/pages/Services";
import ATGSystems from "@/pages/products/ATGSystems";
import FlowMeters from "@/pages/products/FlowMeters";
import FuelDispensers from "@/pages/products/FuelDispensers";
import LPGGas from "@/pages/products/LPGGas";
import MarineIndustrial from "@/pages/products/MarineIndustrial";
import PipelinesForecourt from "@/pages/products/PipelinesForecourt";
import STPPumps from "@/pages/products/STPPumps";
import TanksStorage from "@/pages/products/TanksStorage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: Products,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: Services,
});
const industriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries",
  component: Industries,
});
const brandsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/brands",
  component: Brands,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});
const fuelDispensersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/fuel-dispensers",
  component: FuelDispensers,
});
const stpPumpsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/stp-pumps",
  component: STPPumps,
});
const atgSystemsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/atg-systems",
  component: ATGSystems,
});
const flowMetersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/flow-meters",
  component: FlowMeters,
});
const tanksStorageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/tanks-storage",
  component: TanksStorage,
});
const pipelinesForecourtRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/pipelines-forecourt",
  component: PipelinesForecourt,
});
const lpgGasRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/lpg-gas",
  component: LPGGas,
});
const marineIndustrialRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/marine-industrial",
  component: MarineIndustrial,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  productsRoute,
  servicesRoute,
  industriesRoute,
  brandsRoute,
  contactRoute,
  adminRoute,
  fuelDispensersRoute,
  stpPumpsRoute,
  atgSystemsRoute,
  flowMetersRoute,
  tanksStorageRoute,
  pipelinesForecourtRoute,
  lpgGasRoute,
  marineIndustrialRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
