import { Analytics } from "@vercel/analytics/react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import HowToPlay from "./pages/HowToPlay";
import PrivacyPolicy from "./pages/PrivacyPolicy";

function App() {
	return (
		<Router>
			<div className="app-container">
				<Navbar />
				<main className="main-content">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/how-to-play" element={<HowToPlay />} />
						<Route
							path="/privacy-policy"
							element={<PrivacyPolicy />}
						/>
						<Route path="*" element={<Home />} />
					</Routes>
				</main>
				<Footer />
			</div>
			<Analytics />
		</Router>
	);
}

export default App;
