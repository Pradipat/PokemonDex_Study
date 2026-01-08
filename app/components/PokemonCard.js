"use client";

import Link from "next/link";
import Image from "next/image";

export default function PokemonCard({ name, url, types, image }) {
    const typeColors = {
        fire: "bg-red-500 text-white",
        water: "bg-blue-500 text-white",
        grass: "bg-green-500 text-white",
        electric: "bg-yellow-400 text-neutral-800",
        ice: "bg-cyan-200 text-neutral-800",
        fighting: "bg-orange-700 text-white",
        poison: "bg-purple-500 text-white",
        ground: "bg-amber-600 text-white",
        flying: "bg-indigo-400 text-white",
        psychic: "bg-pink-500 text-white",
        bug: "bg-lime-500 text-white",
        rock: "bg-stone-500 text-white",
        ghost: "bg-violet-800 text-white",
        dragon: "bg-indigo-700 text-white",
        dark: "bg-neutral-800 text-white",
        steel: "bg-slate-400 text-white",
        fairy: "bg-pink-300 text-neutral-800",
        normal: "bg-neutral-400 text-white",
    };

    const placeholderImage = "https://ui-avatars.com/api/?name=P&background=f3f4f6";

    function cap(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function getIdFromUrl(url) {
        try {
            const path = new URL(url).pathname;
            return path.split("/").filter(Boolean).pop();
        } catch (e) {
            return "";
        }
    }
    
    return (
        <Link
            href={`/pokemon/${name}`}
            className="group relative flex flex-col items-center rounded-2xl border-neutral-200 bg-white p-4 transition-all hover:-translate-y-1 hover:shadow-md animate-in fade-in zoom-in-95 duration-500"
            >

            {/* IMAGE */}
            <div className="relative mb-4 mt-2 flex h-32 w-32 items-center justify-center rounded-full bg-neutral-50 p-2 transition-transform group-hover:scale-110 ">
                <Image
                        src={image || placeholderImage}
                        alt={name}
                        width={120}
                        height={120}
                        className="h-full w-full object-contain"
                    />
            </div>

            <span className="absolute right-3 top-3 font-mono text-xs font-bold text-neutral-300">#{getIdFromUrl(url)}</span>
            <div className="mb-2 text-center font-bold text-lg capitalize text-neutral-800">{cap(name)}</div>

            {/* TYPES */}
            <div className="flex flex-wrap justify-center gap-1.5">
                {types.map((t) => (
                    <span
                        key={t}
                        className={`rounded-md border border-neutral-200 px-2 py-0.5 text-[10px] font-bold uppercase ${typeColors[t]}`}
                    >
                        {t}
                    </span>
                ))} 
            </div>
        </Link>
    );
}