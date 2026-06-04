import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Blocks from "./pages/Blocks";
import Floors from "./pages/Floors";
import Rooms from "./pages/Rooms";
import Beds from "./pages/Beds";
import Students from "./pages/Students";
import Allocation from "./pages/Allocation";
import Principals from "./pages/Principals";
import Wardens from "./pages/Wardens";

import MainLayout from "./layout/MainLayout";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
    path="/wardens"
    element={
        <MainLayout>
            <Wardens />
        </MainLayout>
    }
/>
        <Route
    path="/principals"
    element={
        <MainLayout>
            <Principals />
        </MainLayout>
    }
/>

        <Route
          path="/blocks"
          element={
            <MainLayout>
              <Blocks />
            </MainLayout>
          }
        />

        <Route
          path="/floors"
          element={
            <MainLayout>
              <Floors />
            </MainLayout>
          }
        />

        <Route
          path="/rooms"
          element={
            <MainLayout>
              <Rooms />
            </MainLayout>
          }
        />

        <Route
          path="/beds"
          element={
            <MainLayout>
              <Beds />
            </MainLayout>
          }
        />

        <Route
          path="/students"
          element={
            <MainLayout>
              <Students />
            </MainLayout>
          }
        />

        <Route
          path="/allocation"
          element={
            <MainLayout>
              <Allocation />
            </MainLayout>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;