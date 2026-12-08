import 'primeicons/primeicons.css';
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/tailwind-light/theme.css';
import './App.scss';
import './i18n-next';

import { ScrollTop } from 'primereact/scrolltop';
import { Header } from './sections/Header';
import { Home } from './sections/Home';
import { Training } from './sections/Training';
import { About } from './sections/About';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="w-full">
      <Header />
      <main>
        <Home />
        <Training />
        <About />
      </main>
      <Contact />
      <ScrollTop className="scrollTopBackground" />
    </div>
  );
}

export default App;
