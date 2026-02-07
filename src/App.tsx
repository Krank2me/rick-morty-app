import { ApolloProvider } from "@apollo/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FavoritesProvider } from "./features/favorites/context/FavoritesContext";
import { CharacterDetailPage } from "./pages/CharacterDetailPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { Home } from "./pages/Home";
import { Layout } from "./shared/components/Layout";
import { client } from "./shared/graphql/client";

function App() {
  return (
    <ApolloProvider client={client}>
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="character/:id" element={<CharacterDetailPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ApolloProvider>
  );
}

export default App;
