import GlobalStyles from "./styles/global";
import theme from "./styles/theme";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from "styled-components";
import { BrowserRouter } from "react-router-dom";

import { Routes } from "./routes";


const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento root não encontrado no HTML.");
}
createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
          <ThemeProvider theme={theme}>
            <GlobalStyles />
            <Routes />
          </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
