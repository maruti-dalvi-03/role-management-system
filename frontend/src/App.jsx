import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import SessionInitializer from "./features/auth/SessionInitializer";

function App() {
  return (
    <BrowserRouter>
      <SessionInitializer>
        <AppRoutes />
      </SessionInitializer>
    </BrowserRouter>
  );
}

export default App;
