import Banner from './components/Banner';
import DashBoardHome from './components/DashBoardHome';
import Footer from './components/Footer';
import Header from './components/Header';
import HomePage from './components/HomePage';
import TopCategory from './components/TopCategory';
import AIChatbot from './components/AIChatbot';

function App() {
    return (
        <div>
            <header>
                <Header />
            </header>
            <main>
                <Banner />
            </main>
            <div className="w-7xl mx-auto ">
                <HomePage />
                <TopCategory />
                <DashBoardHome />
            </div>

            <footer>
                <Footer />
            </footer>

            {/* AI Chatbot Widget */}
            <AIChatbot />
        </div>
    );
}

export default App;
