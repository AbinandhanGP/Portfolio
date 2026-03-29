import { BrowserRouter } from "react-router-dom";

import { Contact, Hero, Navbar, Works } from "./components";
import SpaceBackground from "./components/SpaceBackground";

const App = () => {
  return (
    <BrowserRouter>
      <div className='relative z-0 bg-[#020114]'>
        <SpaceBackground />
        <div>
          <Navbar />
          <Hero />
        </div>
        <Works />
        <div className='relative z-0'>
          <Contact />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;