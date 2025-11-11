import "./App.css";
import ProfilePage from "./pages/ProfilePage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Singlepage from "./pages/Singlepage";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProfilePage />} />
          {/* <Route path="/Single-page/:id"element={<Singlepage/>}/> */}
          <Route path="/single-page" element={<Singlepage />} />
        </Routes>
      </BrowserRouter>
      {/* <ProfilePage /> */}
    </>
  );
}
