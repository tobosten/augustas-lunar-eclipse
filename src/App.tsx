import "./index.css";
import PurpleSmoke from "./assets/purple-smoke.avif";
import AugustaUnder from "./assets/augusta-under.jpg";
import SeptimontImage from "./assets/septimont.png";
import LunarEclipse from "./assets/lunar-eclipse.png";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-div header-div-left">
          <div className="meteor m1"></div>
          <div className="meteor m2"></div>
          <div className="meteor m3"></div>
          <div className="lunar-animation"></div>
          <img
            src={LunarEclipse}
            alt="Lunar Eclipse"
            className="header-img-left"
          />
        </div>
        <h1 className="app-title">
          Augustas <br />
          Lunar Eclipse
        </h1>
        <div className="header-div">
          <img
            src={AugustaUnder}
            alt="Augusta Under"
            className="header-img-mask-right header-img-right"
          />
        </div>
      </header>

      <main className="app-main">
        <div className="main-image-container">
          <img src={SeptimontImage} alt="septimont" className="main-img" />
        </div>

        <div className="main-text-container">
          <p className="main-text">
            This contender's Resonance history dates back to early childhood,
            nearly concurrent with her age. It is speculated that she is a
            Congenital Resonator.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
