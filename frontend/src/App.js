import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useVaidya, scrollState } from "@/store";
import World from "@/three/World";
import Plates from "@/components/Plates";
import Canopy from "@/components/Canopy";
import Nav from "@/components/Nav";
import Marquee from "@/components/Marquee";
import Hero from "@/sections/Hero";
import Doshas from "@/sections/Doshas";
import Garden from "@/sections/Garden";
import Dinacharya from "@/sections/Dinacharya";
import Panchakarma from "@/sections/Panchakarma";
import Seasons from "@/sections/Seasons";
import Quiz from "@/sections/Quiz";
import Newsletter from "@/sections/Newsletter";
import Footer from "@/sections/Footer";
import "@/App.css";

gsap.registerPlugin(ScrollTrigger);

const TRIGGERS = [
    { id: "hero", start: "top top", end: "+=140%" },
    { id: "doshas", start: "top center", end: "bottom center" },
    { id: "garden", start: "top center", end: "bottom center" },
    { id: "dinacharya", start: "top center", end: "bottom center" },
    { id: "panchakarma", start: "top center", end: "bottom center" },
    { id: "seasons", start: "top center", end: "bottom center" },
    { id: "quiz", start: "top center", end: "bottom center" },
    { id: "newsletter", start: "top center", end: "bottom center" },
];

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { err: false };
    }
    static getDerivedStateFromError() {
        return { err: true };
    }
    render() {
        if (this.state.err) {
            return (
                <div className="min-h-screen grid place-items-center text-center p-8 text-ivory/70 bg-forest-night">
                    <div>
                        <p className="font-display italic text-2xl">The forest paused for breath.</p>
                        <button
                            data-testid="error-reload"
                            onClick={() => window.location.reload()}
                            className="mt-4 underline text-copper"
                        >
                            Re-enter the forest
                        </button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

function App() {
    const reduced = useVaidya((s) => s.reduced);

    useEffect(() => {
        const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        useVaidya.setState({ reduced: isReduced });
        let lenis;
        if (!isReduced) {
            lenis = new Lenis({ duration: 1.2, smoothWheel: true });
            window.__vaidya_lenis = lenis;
            lenis.on("scroll", ScrollTrigger.update);
            let raf;
            const loop = (t) => {
                lenis.raf(t);
                raf = requestAnimationFrame(loop);
            };
            raf = requestAnimationFrame(loop);
        }
        const triggers = TRIGGERS.map(({ id, start, end }) =>
            ScrollTrigger.create({
                id,
                trigger: `#${id}`,
                start,
                end,
                onUpdate: (self) => {
                    scrollState[id] = self.progress;
                },
                onEnter: () => useVaidya.getState().setActive(id),
                onEnterBack: () => useVaidya.getState().setActive(id),
            })
        );
        const t = setTimeout(() => ScrollTrigger.refresh(), 900);
        return () => {
            clearTimeout(t);
            triggers.forEach((x) => x.kill());
            lenis?.destroy();
        };
    }, []);

    return (
        <ErrorBoundary>
            <div className="relative min-h-screen overflow-x-clip bg-forest-night text-ivory font-body">
                <div
                    className="fixed inset-0 z-[-1]"
                    style={{
                        background:
                            "radial-gradient(1200px 700px at 18% -5%, rgba(184,115,51,0.16), transparent 60%), linear-gradient(180deg, #1a2b14 0%, #14230e 45%, #0f1a0c 100%)",
                    }}
                />
                {reduced ? null : <World />}
                <Plates />
                <Canopy />
                <Nav />
                <main className="relative z-10 pointer-events-none">
                    <Hero />
                    <Marquee />
                    <Doshas />
                    <Garden />
                    <Dinacharya />
                    <Panchakarma />
                    <Seasons />
                    <Quiz />
                    <Newsletter />
                    <Footer />
                </main>
            </div>
        </ErrorBoundary>
    );
}

export default App;
