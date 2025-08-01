import ReactDOM from "react-dom/client";
import App from './App.jsx'
import store from './assets/store/store.js';
import { Provider } from "react-redux";
import "primereact/resources/themes/lara-light-indigo/theme.css"; 
import "primereact/resources/primereact.min.css";                 
import "primeicons/primeicons.css";   


ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
      <App />
  </Provider>
);
