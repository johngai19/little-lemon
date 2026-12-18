import Header from "./components/Header";
import Main from "./Main";
import Footer from "./components/Footer";

// App shell: the site header, the routed main content and the footer.
// All page content is semantic (<header>, <main>, <footer>) so screen
// readers and search engines can understand the page structure.
function App() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}

export default App;
