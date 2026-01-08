import { Search, SlidersHorizontal, ChevronDown, RotateCcw, Map as MapIcon, Check } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function PokemonFilter({
    searchQuery, setSearchQuery, 
    selectedType, setSelectedType, 
    sortBy, setSortBy,
    selectedRegion, setSelectedRegion,
    minAttack, setMinAttack,
    selectedHeight, setSelectedHeight,
    resetFilters
}) {
    const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const options = [
        { value: "id-asc", label: "Lowest Number" },
        { value: "id-desc", label: "Highest Number" },
        { value: "name-asc", label: "A - Z" },
    ];

    const selectedLabel = options.find(opt => opt.value === sortBy)?.label;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // typeColor
    const typeConfigs = {
        all: { color: "bg-neutral-800", border: "border-neutral-800", text: "text-white" },
        fire: { color: "bg-[#FF421C]", border: "border-[#FF421C]", text: "text-white" },
        water: { color: "bg-[#2992FF]", border: "border-[#2992FF]", text: "text-white" },
        grass: { color: "bg-[#48D0B0]", border: "border-[#48D0B0]", text: "text-white" },
        electric: { color: "bg-[#FFD733]", border: "border-[#FFD733]", text: "text-neutral-900" },
        psychic: { color: "bg-[#FF65D5]", border: "border-[#FF65D5]", text: "text-white" },
        dragon: { color: "bg-[#8A75FF]", border: "border-[#8A75FF]", text: "text-white" },
        bug: { color: "bg-[#A8B820]", border: "border-[#A8B820]", text: "text-white" },
        normal: { color: "bg-[#A8A878]", border: "border-[#A8A878]", text: "text-white" },
    };

    const types = ["all", "fire", "water", "grass", "electric", "psychic", "dragon", "bug", "normal"];

    return(
        <div className="mb-8 space-y-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
        
                {/* Search Box */}
                <div className="relative flex-1 group">
                    <Search 
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-black transition-colors" 
                        size={18} 
                    />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="ค้นหาชื่อ หรือ เลข ID..."
                        className="h-12 w-full rounded-2xl border border-neutral-200 bg-white pl-11 pr-4 text-sm outline-none transition-all focus:border-black focus:ring-4 focus:ring-neutral-100 shadow-sm placeholder:text-neutral-400"
                    />
                </div>

                <div className="flex h-12 gap-2">
                    
                    {/* Sort Dropdown */}
                    <div className="relative flex-1 md:flex-none" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            className="flex h-12 w-full min-w-[180px] items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 text-sm font-semibold shadow-sm transition-all hover:bg-neutral-50 active:scale-95"
                        >
                            <span>{selectedLabel}</span>
                            <ChevronDown 
                                className={`text-neutral-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} 
                                size={18} 
                            />
                        </button>

                        {isOpen && (
                            <ul className="absolute left-0 z-50 mt-2 w-full min-w-[200px] overflow-hidden rounded-2xl border border-neutral-100 bg-white p-1 shadow-xl animate-in fade-in zoom-in-95 duration-200">
                                {options.map((option) => (
                                    <li key={option.value}>
                                        <button
                                            onClick={() => {
                                                setSortBy(option.value);
                                                setIsOpen(false);
                                            }}
                                            className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm transition-colors ${
                                                sortBy === option.value 
                                                ? "bg-neutral-100 text-black font-bold" 
                                                : "text-neutral-600 hover:bg-neutral-50"
                                            }`}
                                        >
                                            {option.label}
                                            {sortBy === option.value && <Check size={14} className="text-black" />}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Advanced Toggle Button */}
                    <button 
                        onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                        className={`flex h-full items-center justify-center gap-2 rounded-2xl border px-5 text-sm font-semibold transition-all shadow-sm ${
                            isAdvancedOpen 
                            ? 'bg-black text-white border-black' 
                            : 'bg-white text-black hover:bg-neutral-50 border-neutral-200'
                        }`}
                    >
                        <SlidersHorizontal size={18} />
                        <span className="hidden sm:inline">Filters</span>
                    </button>
                </div>
            </div>

            {/* --- 2. QUICK TYPE SELECTION (Colorful Chips) --- */}
            <div className="flex flex-wrap gap-2">
                {types.map((type) => {
                    const isActive = selectedType === type;
                    const config = typeConfigs[type] || typeConfigs.all;
                    
                    return (
                        <button
                            key={type}
                            onClick={() => setSelectedType(type)}
                            className={`px-5 py-2 rounded-xl border-2 text-xs font-bold transition-all transform active:scale-95 uppercase tracking-wider ${
                                isActive 
                                ? `${config.color} ${config.border} ${config.text} shadow-md` 
                                : `bg-white border-neutral-100 text-neutral-500 hover:border-neutral-300`
                            }`}
                        >
                            {type}
                        </button>
                    );
                })}
            </div>

            {/* --- 3. ADVANCED FILTERS PANEL --- */}
            {isAdvancedOpen && (
                <div className="animate-in fade-in zoom-in-95 duration-200 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        
                        {/* Region Selection */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-neutral-400">
                                <MapIcon size={16} />
                                <span>Region</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {["all", "kanto", "johto", "hoenn", "sinnoh"].map((r) => (
                                    <button
                                        key={r}
                                        onClick={() => setSelectedRegion(r)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                                            selectedRegion === r
                                            ? 'bg-neutral-100 border-neutral-300 text-black'
                                            : 'bg-white border-transparent text-neutral-400 hover:bg-neutral-50'
                                        }`}
                                    >
                                        {r.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Reset Section */}
                        <div className="flex items-end justify-start md:justify-end lg:col-start-3">
                            <button 
                                onClick={resetFilters}
                                className="group flex items-center gap-2 rounded-2xl bg-red-50 px-6 py-3 text-sm font-bold text-red-500 transition-all hover:bg-red-500 hover:text-white"
                            >
                                <RotateCcw size={18} className="group-active:rotate-180 transition-transform duration-500" />
                                Clear All Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}