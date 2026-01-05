import React, { useMemo } from "react";
import Particles from "react-tsparticles";

function ParticlesBg({ className = "app-bg" }) {
    const options = useMemo(
        () => ({
            background: { color: "#001f3f" },
            particles: {
                number: { value: 120 },
                color: { value: "#dddddd" },
                opacity: { value: 0.55 },
                links: { enable: true, color: "#dddddd", opacity: 0.25 },
                move: { enable: true, speed: 1 },
            },
        }),
        []
    );

    return (
        <div className={className} aria-hidden>
            <Particles id="tsparticles" options={options} />
        </div>
    );
}

export default ParticlesBg;


