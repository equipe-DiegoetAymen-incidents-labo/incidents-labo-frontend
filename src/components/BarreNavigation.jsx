import { NavLink } from 'react-router-dom';

export default function BarreNavigation() {
  return (
    <aside className="barre-navigation">
      <div className="barre-navigation__marque">
        <img src="/favicon.svg" alt="Logo LabDesk" className="barre-navigation__logo" />
        <div>
          <h2>LabDesk</h2>
          <p>Soutien informatique</p>
        </div>
      </div>

      <nav>
        <NavLink to="/" end>
          Locaux
        </NavLink>
        <NavLink to="/incidents" end>
          Incidents
        </NavLink>
        <NavLink to="/incidents/nouveau">
          Signaler un incident
        </NavLink>
      </nav>

      <div className="barre-navigation__pied">
        Cégep Marie-Victorin
      </div>
    </aside>
  );
}