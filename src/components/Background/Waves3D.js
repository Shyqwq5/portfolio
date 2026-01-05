import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function Waves3D() {
    const containerRef = useRef(null);
    const animationRef = useRef({ frameId: 0, startTime: 0 });
    const scrollProgressRef = useRef(0); // 0 ~ 1

    useEffect(() => {
        const containerElement = containerRef.current;
        if (!containerElement) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            55,
            containerElement.clientWidth / containerElement.clientHeight,
            0.1,
            1000
        );
        camera.position.set(0, 20, 60);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio || 1);
        renderer.setSize(containerElement.clientWidth, containerElement.clientHeight);
        renderer.setClearColor(0x000000, 0); // transparent
        containerElement.appendChild(renderer.domElement);

        const ambientLight = new THREE.AmbientLight(0x88aaff, 0.45);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0x88ccff, 0.8);
        directionalLight.position.set(30, 50, 30);
        scene.add(directionalLight);

        // Larger plane to cover the whole viewport and avoid trapezoid edges
        // Keep high subdivision for fine details
        const geometry = new THREE.PlaneGeometry(1000, 1000, 220, 220);
        const material = new THREE.MeshPhongMaterial({
            color: 0x1a5cff,
            specular: 0x4488ee,
            shininess: 40,
            flatShading: false,
            side: THREE.DoubleSide,
        });

        const mesh = new THREE.Mesh(geometry, material);
        // Make the water plane perfectly horizontal to camera
        mesh.rotation.set(-Math.PI / 2, 0, 0);
        scene.add(mesh);

        // Cache original positions for wave animation
        const positionAttribute = geometry.attributes.position;
        const basePositions = new Float32Array(positionAttribute.array.length);
        basePositions.set(positionAttribute.array);

        const animate = (timeMs) => {
            const time = timeMs * 0.001;
            const array = positionAttribute.array;
            const progress = scrollProgressRef.current; // 0..1
            // Ease-in so it starts very low and accelerates later
            const eased = Math.pow(progress, 2);
            // Wave amplitude grows with scroll
            const minAmp = 0.4;
            const maxAmp = 2.0;
            const amplitude = minAmp + (maxAmp - minAmp) * eased + 0.2 * Math.sin(time * 0.6); // slight tide influence

            for (let i = 0; i < array.length; i += 3) {
                const x = basePositions[i + 0];
                const y = basePositions[i + 1];
                // Combine multiple sine waves for richer surface
                const wave1 = Math.sin(x * 0.22 + time * 1.3);
                const wave2 = Math.cos(y * 0.24 - time * 1.0);
                const wave3 = Math.sin((x + y) * 0.12 + time * 0.9);
                const smallChop = Math.sin(x * 0.9 + y * 1.1 + time * 2.2) * 0.12;
                array[i + 2] = (wave1 + wave2 + wave3) * amplitude + smallChop; // z displacement
            }

            positionAttribute.needsUpdate = true;

            // Lock camera to avoid perceived tilt that creates trapezoid feel
            camera.position.x = 0;
            camera.lookAt(0, 0, 0);

            // Tide up/down and overall water level
            const tide = Math.sin(time * 0.4); // ~15s period
            const tideY = tide * 6; // vertical oscillation
            // Keep initial water very low (bottom ~1/6 of the view) and rise with scroll
            const minY = -70; // very low at start
            const maxY = -8;  // near bottom edge when fully scrolled
            mesh.position.y = minY + (maxY - minY) * eased + tideY;

            // Subtle color shift with tide/scroll
            const hue = 0.56 + 0.08 * eased + 0.02 * Math.sin(time * 0.3); // blue→cyan
            const sat = 0.7;
            const light = 0.46 + 0.05 * ((tide + 1) * 0.5);
            material.color.setHSL(hue, sat, light);

            renderer.render(scene, camera);
            animationRef.current.frameId = requestAnimationFrame(animate);
        };

        animationRef.current.frameId = requestAnimationFrame(animate);

        const handleResize = () => {
            if (!containerElement) return;
            const { clientWidth, clientHeight } = containerElement;
            camera.aspect = clientWidth / clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(clientWidth, clientHeight);
        };

        window.addEventListener("resize", handleResize);

        // Update scroll progress (0..1)
        const updateScrollProgress = () => {
            const doc = document.documentElement;
            const scrollTop = window.scrollY || doc.scrollTop || 0;
            const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
            const p = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
            scrollProgressRef.current = p;
        };
        updateScrollProgress();
        window.addEventListener("scroll", updateScrollProgress, { passive: true });

        return () => {
            cancelAnimationFrame(animationRef.current.frameId);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("scroll", updateScrollProgress);
            renderer.dispose();
            material.dispose();
            geometry.dispose();
            if (containerElement.contains(renderer.domElement)) {
                containerElement.removeChild(renderer.domElement);
            }
        };
    }, []);

    return <div ref={containerRef} className="app-bg" aria-hidden />;
}

export default Waves3D;



