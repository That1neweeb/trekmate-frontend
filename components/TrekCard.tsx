import type { Trek } from "@/data/trek";
import Link from "next/link";

interface TrekCardProps {
    trek: Trek;
}

export default function TrekCard({ trek }: TrekCardProps) {
    const difficultyColor =
        trek.difficulty === "Easy - Moderate"
            ? "text-green-700"
            : trek.difficulty === "Moderate"
              ? "text-yellow-700"
              : "text-red-600";

    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {/* Image placeholder */}
            <div className="h-40 bg-slate-200 flex items-center justify-center">
                <span className="text-gray-500 text-sm">Trek Image Placeholder</span>

                {/* Add Next.js Image component here */}
            </div>

            {/* Card content */}
            <div className="p-3">
                <h3 className="font-semibold text-sm text-gray-900 truncate">{trek.trekName}</h3>

                <p className="text-xs text-gray-500 mt-1 truncate">
                    <span className="text-green-700">◉</span> {trek.location}
                </p>

                {/* Trek details */}
                <div className="grid grid-cols-3 gap-2 mt-5">
                    <div>
                        <p className="text-[10px] text-gray-500 font-semibold">DIFFICULTY</p>
                        <p className={`text-xs font-medium mt-1 ${difficultyColor}`}>● {trek.difficulty}</p>
                    </div>

                    <div>
                        <p className="text-[10px] text-gray-500 font-semibold">ALTITUDE</p>
                        <p className="text-xs font-medium text-gray-700 mt-1">↑ {trek.altitude.toLocaleString()}m</p>
                    </div>

                    <div>
                        <p className="text-[10px] text-gray-500 font-semibold">DURATION</p>
                        <p className="text-xs font-medium text-gray-700 mt-1">◷ {trek.duration} Days</p>
                    </div>
                </div>

                {/* Location button */}
                <Link
                    href={`/treks/${trek.id}`}
                    className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white text-xs font-medium rounded-lg py-3 mt-5 transition-colors"
                >
                    ↗ View Location
                </Link>
            </div>
        </div>
    );
}
