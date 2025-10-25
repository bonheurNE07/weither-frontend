"use client";

export const Footer = () => {

  return (
    <footer className="py-8 text-center text-muted border-t border-gray-300 dark:border-gray-800/30">
        <div className="container mx-auto">
          <p>Prototype. © {new Date().getFullYear()} Weither</p>
        </div>
    </footer>
  );
};