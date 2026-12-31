"use client";

import TrekCard from "@/components/TrekCard";
import { dummyTreks } from "@/data/trek";
import { useMemo, useState } from "react";

export default function Dashboard() {
    const [currentPage, setCurrentPage] = useState(1);

    const [difficulty, setDifficulty] = useState("All Difficulties");
    const [duration, setDuration] = useState("All Durations");
    const [altitude, setAltitude] = useState("Highest First");

    const itemsPerPage = 3;

    // Filtering and sorting
    const filteredTreks = useMemo(() => {
        let result = [...dummyTreks];

        if (difficulty !== "All Difficulties") {
            result = result.filter(trek => trek.difficulty === difficulty);
        }

        if (duration === "4-8 Days") {
            result = result.filter(trek => trek.duration >= 4 && trek.duration <= 8);
        }

        if (duration === "9-14 Days") {
            result = result.filter(trek => trek.duration >= 9 && trek.duration <= 14);
        }

        result.sort((a, b) => (altitude === "Highest First" ? b.altitude - a.altitude : a.altitude - b.altitude));

        return result;
    }, [difficulty, duration, altitude]);

    // Pagination
    const totalPages = Math.ceil(filteredTreks.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;

    const displayedTreks = filteredTreks.slice(startIndex, startIndex + itemsPerPage);

    const resetFilters = () => {
        setDifficulty("All Difficulties");
        setDuration("All Durations");
        setAltitude("Highest First");
        setCurrentPage(1);
    };

    return (
        <div className="min-h-screen bg-[#E8F1FF] p-6 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Hero section */}
                <section className="h-44 rounded-xl overflow-hidden bg-slate-700 flex items-center px-6 md:px-8 text-white">
                    {/* Replace background with your hero image */}

                    <div>
                        <span className="text-[10px] bg-white/20 rounded-full px-3 py-1">
                            ● {dummyTreks.length} VERIFIED TRAILS AVAILABLE
                        </span>

                        <h1 className="text-2xl md:text-3xl font-bold mt-3 max-w-md">
                            Discover Your Next Alpine Expedition
                        </h1>
                    </div>
                </section>

                {/* Filter section */}
                <section className="bg-white rounded-xl p-4 mt-4 flex flex-wrap items-center gap-4">
                    {/* Duration */}
                    <div className="flex items-center gap-2">
                        <label className="text-[10px] font-semibold text-gray-600">◷ DURATION</label>

                        <select
                            value={duration}
                            onChange={e => {
                                setDuration(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="text-xs bg-gray-50 border rounded-md p-2 text-gray-700"
                        >
                            <option>All Durations</option>
                            <option>4-8 Days</option>
                            <option>9-14 Days</option>
                        </select>
                    </div>

                    {/* Altitude */}
                    <div className="flex items-center gap-2">
                        <label className="text-[10px] font-semibold text-gray-600">↑ ALTITUDE</label>

                        <select
                            value={altitude}
                            onChange={e => {
                                setAltitude(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="text-xs bg-gray-50 border rounded-md p-2 text-gray-700"
                        >
                            <option>Highest First</option>
                            <option>Lowest First</option>
                        </select>
                    </div>

                    {/* Difficulty */}
                    <div className="flex items-center gap-2">
                        <label className="text-[10px] font-semibold text-gray-600">◈ DIFFICULTY</label>

                        <select
                            value={difficulty}
                            onChange={e => {
                                setDifficulty(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="text-xs bg-gray-50 border rounded-md p-2 text-gray-700"
                        >
                            <option>All Difficulties</option>
                            <option>Easy - Moderate</option>
                            <option>Moderate</option>
                            <option>Challenging</option>
                        </select>
                    </div>

                    {/* Reset */}
                    <button onClick={resetFilters} className="text-xs text-gray-600 hover:text-black ml-auto">
                        ↻ Reset
                    </button>
                </section>

                {/* Trek cards */}
                <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {displayedTreks.map(trek => (
                        <TrekCard key={trek.id} trek={trek} />
                    ))}

                    {displayedTreks.length === 0 && (
                        <div className="col-span-full bg-white rounded-xl p-10 text-center text-gray-500">
                            No treks found.
                        </div>
                    )}
                </section>

                {/* Pagination */}
                <section className="bg-white rounded-xl p-4 mt-5 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-gray-500">
                        Showing {filteredTreks.length === 0 ? 0 : startIndex + 1}
                        {" - "}
                        {Math.min(startIndex + itemsPerPage, filteredTreks.length)}
                        {" of "}
                        {filteredTreks.length} trekking destinations
                    </p>

                    <div className="flex items-center gap-2">
                        {/* Previous */}
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            className="px-2 py-1 text-gray-600 disabled:opacity-30"
                        >
                            ‹
                        </button>

                        {/* Page numbers */}
                        {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-8 h-8 rounded-lg text-xs ${
                                    currentPage === page ? "bg-green-700 text-white" : "text-gray-700 hover:bg-gray-100"
                                }`}
                            >
                                {page}
                            </button>
                        ))}

                        {/* Next */}
                        <button
                            disabled={currentPage === totalPages || totalPages === 0}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            className="px-2 py-1 text-gray-600 disabled:opacity-30"
                        >
                            ›
                        </button>
                    </div>
                </section>
            </div>
        </div>
    );
}
