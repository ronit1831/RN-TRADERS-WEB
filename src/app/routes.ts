import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Products } from "./pages/Products";
import { SanitaryPlumbing } from "./pages/SanitaryPlumbing";
import { HardwareSupplies } from "./pages/HardwareSupplies";
import { ElectricalSupplies } from "./pages/ElectricalSupplies";
import { SafetyEquipment } from "./pages/SafetyEquipment";
import { Industries } from "./pages/Industries";
import { Process } from "./pages/Process";
import { KnowledgeCenter } from "./pages/KnowledgeCenter";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "products", Component: Products },
      { path: "sanitary-plumbing", Component: SanitaryPlumbing },
      { path: "hardware-supplies", Component: HardwareSupplies },
      { path: "electrical-supplies", Component: ElectricalSupplies },
      { path: "safety-equipment", Component: SafetyEquipment },
      { path: "industries", Component: Industries },
      { path: "process", Component: Process },
      { path: "knowledge-center", Component: KnowledgeCenter },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);