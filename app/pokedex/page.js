"use client";

import PokemonCard from "../components/PokemonCard";
import PokemonFilter from "../components/PokemonFilter";
import { useState, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import axios from "axios";

export default function PokedexPage() {
    const [allPokemon, setAllPokemon] = useState([]);
    const [filteredByType, setFilteredByType] = useState([]);
    const [displayList, setDisplayList] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);

    //States Filter
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedType, setSelectedType] = useState("all");
    const [sortBy, setSortBy] = useState("id-asc");
    const [selectedRegion, setSelectedRegion] = useState("all");
    const [minAttack, setMinAttack] = useState(0);
    const [selectedHeight, setSelectedHeight] = useState("all");

    const extractId = (url) => {
        if (!url) return 0;
        const parts = url.split("/").filter(Boolean);
        return parseInt(parts.pop()) || 0;
    };

    const regions = {
        kanto: { start: 1, end: 151 },
        johto: { start: 152, end: 251 },
        hoenn: { start: 252, end: 386 },
        sinnoh: { start: 387, end: 493 },
    };

    // 1. ดึง All Pokemon List (เมื่อเข้าหน้าเว็บครั้งแรก)
    useEffect(() => {
        async function fetchMasterList() {
            try {
                const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=2000");
                setAllPokemon(res.data.results);
                setFilteredByType(res.data.results);
            } catch (error) {
                console.error("Failed to fetch master list", error);
            }
        }
        fetchMasterList();
    }, []);

    // 2. ดึงข้อมูลตามประเภท (เมื่อ selectedType เปลี่ยน)
    useEffect(() => {
        async function fetchByType() {
            if (selectedType === "all") {
                setFilteredByType(allPokemon);
                return;
            }
            setLoading(true);
            try {
                const res = await axios.get(`https://pokeapi.co/api/v2/type/${selectedType}`);
                const list = res.data.pokemon.map(p => p.pokemon);
                setFilteredByType(list);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchByType();
    }, [selectedType, allPokemon]);

    // 3. กรองข้อมูลจากชื่อและการเรียงลำดับ (Global Filter)
    const filteredResults = useMemo(() => {
        let list = [...filteredByType]; // กรองต่อจากลิสต์ที่แยกประเภทแล้ว

        // Filter: ชื่อ หรือ ID
        if (searchQuery) {
            list = list.filter((p) => {
                const id = extractId(p.url).toString();
                return p.name.toLowerCase().includes(searchQuery.toLowerCase()) || id.includes(searchQuery);
            });
        }

        // Filter: ภูมิภาค (Region) - ใช้การเช็คช่วง ID
        if (selectedRegion !== "all") {
            const range = regions[selectedRegion];
            list = list.filter((p) => {
                const id = extractId(p.url);
                return id >= range.start && id <= range.end;
            });
        }

        // Sorting
        list.sort((a, b) => {
            const idA = extractId(a.url);
            const idB = extractId(b.url);
            if (sortBy === "id-asc") return idA - idB;
            if (sortBy === "id-desc") return idB - idA;
            if (sortBy === "name-asc") return a.name.localeCompare(b.name);
            return 0;
        });

        return list;
    }, [filteredByType, searchQuery, sortBy, selectedRegion]);

    // 4. ดึงข้อมูลละเอียดเฉพาะ 24 ตัวที่จะโชว์
    useEffect(() => {
        async function fetchPageDetails() {
            if (filteredResults.length === 0) {
                setDisplayList([]);
                return;
            }

            setLoading(true);
            const offset = (page - 1) * 24;
            const itemsToDisplay = filteredResults.slice(offset, offset + 24);

            try {
                const detailed = await Promise.all(
                    itemsToDisplay.map(async (p) => {
                        const res = await axios.get(p.url);

                        const artwork = res.data.sprites.other["official-artwork"].front_default;
                        const defaultSprite = res.data.sprites.front_default;

                        const finalImage = artwork || defaultSprite || null;
                        
                        return {
                            name: p.name,
                            url: p.url,
                            types: res.data.types.map((t) => t.type.name),
                            image: finalImage
                        };
                    })
                );
                setDisplayList(detailed);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchPageDetails();
    }, [filteredResults, page]);

    useEffect(() => {
        setPage(1);
    }, [searchQuery, selectedType, sortBy, selectedRegion]);

    // Reset Filter
        const resetFilters = () => {
            setSearchQuery("");
            setSelectedType("all");
            setSortBy("id-asc");
            setSelectedRegion("all");
            setMinAttack(0);
            setSelectedHeight("all");
        };

    const totalPages = Math.ceil(filteredResults.length / 24);

    return (
        <main className="min-h-screen bg-neutral-50 px-4 py-6 sm:px-8 sm:py-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <header className="mb-6 flex items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold">Pokédex</h1>
                        <p className="text-sm text-neutral-600">เลือก Pokémon เพื่อดูรายละเอียด {filteredResults.length} ตัว</p>
                    </div>
                </header>

                {/* PokemonFilter */}
                <PokemonFilter 
                    searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                    selectedType={selectedType} setSelectedType={setSelectedType}
                    sortBy={sortBy} setSortBy={setSortBy}
                    selectedRegion={selectedRegion} setSelectedRegion={setSelectedRegion}
                    resetFilters={resetFilters}
                />

                {/* PokemonListGrid */}
                {loading ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {[...Array(24)].map((_, i) => (
                            <div key={i} className="flex h-[241px] flex-col items-center rounded-2xl border border-neutral-100 bg-white p-4">
                                <div className="relative mb-4 mt-2 h-32 w-32 animate-pulse rounded-full bg-neutral-100" />                          
                                <div className="mb-3 h-6 w-24 animate-pulse rounded-lg bg-neutral-100" />
                                <div className="flex gap-1.5">
                                    <div className="h-5 w-12 animate-pulse rounded-md bg-neutral-100" />
                                    <div className="h-5 w-12 animate-pulse rounded-md bg-neutral-100" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {displayList.map((p) => (
                                <PokemonCard 
                                    key={p.name} 
                                    name={p.name} 
                                    url={p.url} 
                                    types={p.types}
                                    image={p.image}
                                />
                        ))}
                        {displayList.length === 0 && (
                            <div className="col-span-full py-10 text-center text-neutral-500">ไม่พบข้อมูล</div>
                        )}
                    </section>
                )}

                {/* Pagination */}
                <div className="mt-[12px] flex flex-col items-center gap-4 border-t border-neutral-100 pt-8">
                    <div className="flex items-center gap-2">
                        {/* ปุ่มไปหน้าแรกสุด */}
                        <button
                            onClick={() => setPage(1)}
                            disabled={page === 1 || loading}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 transition hover:bg-neutral-50 disabled:opacity-20"
                        >
                            <ChevronsLeft size={18} />
                        </button>

                        {/* ปุ่มย้อนกลับ */}
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1 || loading}
                            className="flex h-10 items-center gap-1 rounded-xl border border-neutral-200 px-4 text-sm font-medium transition hover:bg-neutral-50 disabled:opacity-20"
                        >
                            <ChevronLeft size={18} />
                            <span className="hidden sm:inline">Previous</span>
                        </button>

                        {/* เลขหน้าปัจจุบัน */}
                        <div className="flex items-center px-4">
                            <span className="text-sm font-medium">
                            Page <span className="font-bold text-black">{page}</span> 
                            <span className="mx-1 text-neutral-400">of</span> 
                            <span className="text-neutral-600">{totalPages || 1}</span>
                            </span>
                        </div>

                        {/* ปุ่มถัดไป */}
                        <button
                            onClick={() => setPage((p) => p + 1)}
                            disabled={page >= totalPages || loading}
                            className="flex h-10 items-center gap-1 rounded-xl bg-black px-4 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-500"
                        >
                            <span className="hidden sm:inline">Next</span>
                            <ChevronRight size={18} />
                        </button>

                        {/* ปุ่มไปหน้าสุดท้าย*/}
                        <button
                            onClick={() => setPage(totalPages)}
                            disabled={page === totalPages || loading}
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 transition hover:bg-neutral-50 disabled:opacity-20"
                        >
                            <ChevronsRight size={18} />
                        </button>
                        </div>

                        {/* แถบ progress bar*/}
                        <div className="h-1 w-32 overflow-hidden rounded-full bg-neutral-100">
                        <div 
                            className="h-full bg-black transition-all duration-300" 
                            style={{ width: `${(page / totalPages) * 100}%` }}
                        />
                        </div>
                    </div>
                </div>
        </main>
    );
}