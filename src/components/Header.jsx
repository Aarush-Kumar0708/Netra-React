import { useEffect, useState } from "react";
import "../App.css";

function Header() {
    const [clock, setClock] = useState("--:--:--");

    useEffect(() => {
        function updateClock() {
            setClock(new Date().toLocaleTimeString());
        }

        updateClock();
        const interval = setInterval(updateClock, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <header className="topbar">
            <div className="brand">
                <div className="brand-logo">N</div>
                <div>
                    <h1>NETRA</h1>
                    <p>ROBOT MISSION CONTROL</p>
                </div>
            </div>


            <nav>
                <a href="#dashboard">Dashboard</a>
                <a href="#fleet">Fleet</a>
                <a href="#telemetry">Telemetry</a>
                <a href="#alerts">Alerts</a>
            </nav>

            <div className="header-right">
                <span className="online-dot"></span>
                <span>SYSTEM ONLINE</span>
                <strong id="clock">{clock}</strong>
                <button id="dispatch-open" type="button">+ Dispatch Mission</button>
            </div>
        </header>
    );
}

export default Header;
