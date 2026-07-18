import React from "react";

/**
 * ==========================================================
 * Theme Toggle Component
 * ----------------------------------------------------------
 * Supports:
 *  - Light
 *  - Dark
 *  - Auto (System)
 *
 * Props
 * -----
 * currentTheme : "light" | "dark" | "auto"
 * onChange(theme)
 * ==========================================================
 */

function ThemeToggle({

    currentTheme,

    onChange,

}) {

    const themes = [

        {
            id: "light",
            icon: "☀️",
            label: "Light",
        },

        {
            id: "dark",
            icon: "🌙",
            label: "Dark",
        },

        {
            id: "auto",
            icon: "💻",
            label: "Auto",
        },

    ];

    return (

        <div
            className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/20
                bg-white/10
                p-2
                shadow-lg
                backdrop-blur-lg
            "
        >

            {

                themes.map(theme => (

                    <button

                        key={theme.id}

                        onClick={() => onChange(theme.id)}

                        className={`

                            flex
                            items-center
                            gap-2

                            rounded-xl

                            px-4

                            py-2

                            transition-all

                            duration-300

                            ${
                                currentTheme === theme.id

                                    ? "bg-green-500 text-white shadow-lg scale-105"

                                    : "hover:bg-white/10"

                            }

                        `}

                    >

                        <span className="text-lg">

                            {theme.icon}

                        </span>

                        <span
                            className="
                                text-sm
                                font-semibold
                            "
                        >

                            {theme.label}

                        </span>

                    </button>

                ))

            }

        </div>

    );

}

export default ThemeToggle;