import React from "react";

/**
 * ==========================================================
 * Header Component
 * ----------------------------------------------------------
 * Displays:
 *  - Game Logo
 *  - Game Title
 *  - Funny Subtitle
 *  - Theme Toggle Placeholder
 *
 * The ThemeToggle component will be plugged in later.
 * ==========================================================
 */

function Header({

    currentTheme,

    onThemeToggle

}) {

    return (

        <header
            className="
                sticky
                top-0
                z-40
                backdrop-blur-lg
                bg-white/10
                border-b
                border-white/20
                shadow-lg
            "
        >

            <div
                className="
                    mx-auto
                    flex
                    max-w-7xl
                    items-center
                    justify-between
                    px-8
                    py-5
                "
            >

                {/* ===========================
                        LEFT SIDE
                ============================ */}

                <div>

                    <h1
                        className="
                            text-4xl
                            font-extrabold
                            tracking-wide
                            bg-gradient-to-r
                            from-green-400
                            via-emerald-500
                            to-green-600
                            bg-clip-text
                            text-transparent
                        "
                    >
                        🐍 Retro Snake
                    </h1>

                    <p
                        className="
                            mt-2
                            text-sm
                            text-gray-500
                            dark:text-gray-300
                        "
                    >
                        Get a Laptop to play this Game!
                    </p>

                </div>

                {/* ===========================
                        RIGHT SIDE
                ============================ */}

                <button

                    onClick={onThemeToggle}

                    className="
                        rounded-xl
                        border
                        border-white/20
                        bg-white/10
                        px-5
                        py-3
                        text-lg
                        transition
                        duration-300
                        hover:scale-105
                        hover:bg-white/20
                        active:scale-95
                    "

                >

                    {

                        currentTheme === "dark"

                            ? "🌞 Light"

                            : "🌙 Dark"

                    }

                </button>

            </div>

        </header>

    );

}

export default Header;