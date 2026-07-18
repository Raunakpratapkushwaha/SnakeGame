import React from "react";

/**
 * ==========================================================
 * Settings Modal
 * ----------------------------------------------------------
 * Displays the game settings.
 *
 * This component is purely presentational.
 * All state is managed by the parent.
 * ==========================================================
 */

function SettingsModal({

    visible,

    settings,

    onChange,

    onClose,

}) {

    if (!visible) return null;

    return (

        <div
            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/60
                backdrop-blur-md
            "
        >

            <div
                className="
                    w-[520px]
                    rounded-3xl
                    border
                    border-white/20
                    bg-white/10
                    p-8
                    shadow-2xl
                    backdrop-blur-xl
                "
            >

                {/* Title */}

                <h1
                    className="
                        mb-8
                        text-center
                        text-4xl
                        font-extrabold
                        tracking-wider
                    "
                >
                    ⚙ Settings
                </h1>

                {/* Theme */}

                <SettingRow label="Theme">

                    <select

                        value={settings.theme}

                        onChange={(e) =>
                            onChange("theme", e.target.value)
                        }

                        className="
                            rounded-lg
                            bg-gray-800
                            px-3
                            py-2
                            text-white
                        "

                    >

                        <option value="auto">Auto</option>

                        <option value="light">Light</option>

                        <option value="dark">Dark</option>

                    </select>

                </SettingRow>

                {/* Difficulty */}

                <SettingRow label="Difficulty">

                    <select

                        value={settings.difficulty}

                        onChange={(e) =>
                            onChange("difficulty", e.target.value)
                        }

                        className="
                            rounded-lg
                            bg-gray-800
                            px-3
                            py-2
                            text-white
                        "

                    >

                        <option>Easy</option>

                        <option>Normal</option>

                        <option>Hard</option>

                        <option>Insane</option>

                    </select>

                </SettingRow>

                {/* Grid */}

                <SettingRow label="Show Grid">

                    <input

                        type="checkbox"

                        checked={settings.showGrid}

                        onChange={(e) =>
                            onChange("showGrid", e.target.checked)
                        }

                        className="h-5 w-5"

                    />

                </SettingRow>

                {/* FPS */}

                <SettingRow label="Show FPS">

                    <input

                        type="checkbox"

                        checked={settings.showFPS}

                        onChange={(e) =>
                            onChange("showFPS", e.target.checked)
                        }

                        className="h-5 w-5"

                    />

                </SettingRow>

                {/* Divider */}

                <div className="my-8 h-px bg-white/20" />

                {/* Buttons */}

                <div className="flex justify-end">

                    <button

                        onClick={onClose}

                        className="
                            rounded-xl
                            bg-green-500
                            px-6
                            py-3
                            font-bold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-green-600
                        "

                    >
                        Save & Close
                    </button>

                </div>

            </div>

        </div>

    );

}

/* ==========================================================
        Reusable Setting Row
========================================================== */

function SettingRow({

    label,

    children,

}) {

    return (

        <div
            className="
                mb-6
                flex
                items-center
                justify-between
            "
        >

            <span
                className="
                    text-lg
                    font-semibold
                "
            >
                {label}
            </span>

            {children}

        </div>

    );

}

export default SettingsModal;