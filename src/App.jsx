import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import { Suspense } from "react";

function App() {
  return (
    <div className="container mt-3">
      <Header />
      <Suspense fallback={<h2 className="text-center">Loading...</h2>}>
        <Outlet />
      </Suspense>
    </div>
  );
}

export default App;
