import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import { Store } from "./redux/Store.jsx";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Provider store={Store}>
      <StrictMode>
        <App />
        <ToastContainer
          position="top-center"
          autoClose={1800}
          hideProgressBar={true}
          newestOnTop={true}
          closeOnClick
          closeButton={false}
          pauseOnHover={false}
          toastClassName={() =>
            "relative flex items-center gap-3 bg-slate-900/90 backdrop-blur-md text-white text-sm font-semibold px-6 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-700/60 mt-4 transition-all duration-300"
          }
          bodyClassName={() => "flex items-center gap-2 p-0 m-0"}
        />
      </StrictMode>
    </Provider>
  </BrowserRouter>,
);
