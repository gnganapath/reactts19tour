import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Home from "./components/Home";
import HookExample from "./components/HookExamples";
import { HOOK_EXAMPLES } from "./components/hookCatalog";
import LeftSideMenu from "./components/LeftSideMenu";
import Profile from "./components/Profile";

function AppLayout() {
  return (
    <>
      <Header />
      <div className="app-layout">
        <LeftSideMenu />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            {HOOK_EXAMPLES.map((hook) => (
              <Route
                key={hook.id}
                path={`/hooks/${hook.id}`}
                element={<HookExample hookId={hook.id} />}
              />
            ))}
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename="/reactts19tour">
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
