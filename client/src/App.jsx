import "./App.css";
import { Routes, Route } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import VotingPage from "./pages/VotingPage";
import AllVoters from "./pages/AllVoters";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/all-voters" element={<AllVoters />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/vote" element={<VotingPage />} />
      </Routes>
    </>
  );
}

export default App;
