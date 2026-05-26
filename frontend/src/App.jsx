import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Sales from "./pages/Sales";
import Inventory from "./pages/Inventory";
import Settings from "./pages/Settings";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* DASHBOARD */}

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* CUSTOMERS */}

        <Route
          path="/customers"
          element={<Customers />}
        />


        {/* SALES */}

        <Route
          path="/sales"
          element={<Sales />}
        />


        {/* INVENTORY */}

        <Route
          path="/inventory"
          element={<Inventory />}
        />


        {/* SETTINGS */}

        <Route
          path="/settings"
          element={<Settings />}
        />


        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center text-4xl font-bold">
              Page Not Found
            </div>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;