"use client";

import Link from "next/link";
import { Typewriter } from "react-simple-typewriter";
import { NavBar } from "../components/navbar";
import { Footer } from "../components/footer";

export default function HomePage() {

  return (
    <main className="min-h-screen flex flex-col justify-between bg-[var(--bg)] text-[var(--text)]">
      <NavBar />
      <section className="py-32">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 font-sans tracking-tight">
            <Typewriter
              words={["Modern Weather And Environment Management System"]}
              loop={1}          
              cursor
              cursorStyle="_"
              cursorColor="oklch(0.708 0 0)"
              typeSpeed={90}
              deleteSpeed={50}
              delaySpeed={800}
            />
          </h2>

          <p className="dark:text-muted text-neutral-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            <Typewriter      
              words={[
                `Weither is a modern management system for weather and environmental monitoring.
Track sensors for temperature, humidity, air quality, and agricultural conditions — perfect for open-field farming or indoor setups. Gain actionable insights and maintain optimal environmental conditions effortlessly.`,
              ]}
              loop={1}
              cursor
              cursorColor="oklch(0.398 0.07 227.392)"
              cursorStyle="|"
              cursorBlinking={false}
              typeSpeed={40}
              delaySpeed={300}
              deleteSpeed={20}
            />
          </p>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-8">
        <div className="mx-auto flex justify-center items-center gap-4">
          <Link
            href="/dashboard"
            className="inline-block px-6 py-3 rounded-lg bg-blue-800 text-[var(--primary-foreground)] font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-300"
          >
            Open Dashboard
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
