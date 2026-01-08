import Link from "next/link";
import { getPokemonDetail, getTypeDetail } from "../../lib/pokeapi";
import { notFound } from "next/navigation";
import { ArrowLeft, Ruler, Weight, Zap } from "lucide-react";

function cap(s) {
    if (!s) return "";
    return s.charAt(0).toUpperCase() + s.slice(1);
}

export default async function PokemonDetailPage({ params }) {
    const { name } = await params;
    if (!name) notFound();

    const data = await getPokemonDetail(name);

    //หา Weaknesses
    const typePromises = data.types.map((t) => getTypeDetail(t.type.name));
    const typeResults = await Promise.all(typePromises);

    const weaknesses = new Set();
    typeResults.forEach((typeData) => {
        typeData?.damage_relations?.double_damage_from?.forEach((rel) => {
            weaknesses.add(rel.name);
        });
    });

    const sprite =
        data?.sprites?.other?.["official-artwork"]?.front_default   ||
        data?.sprites?.front_default;

    const typeColors = {
        fire: "bg-red-500 text-white border-red-600",
        water: "bg-blue-500 text-white border-blue-600",
        grass: "bg-green-500 text-white border-green-600",
        electric: "bg-yellow-400 text-neutral-800 border-yellow-500",
        ice: "bg-cyan-200 text-neutral-800 border-cyan-300",
        fighting: "bg-orange-700 text-white border-orange-800",
        poison: "bg-purple-500 text-white border-purple-600",
        ground: "bg-amber-600 text-white border-amber-700",
        flying: "bg-indigo-400 text-white border-indigo-500",
        psychic: "bg-pink-500 text-white border-pink-600",
        bug: "bg-lime-500 text-white border-lime-600",
        rock: "bg-stone-500 text-white border-stone-600",
        ghost: "bg-violet-800 text-white border-violet-900",
        dragon: "bg-indigo-700 text-white border-indigo-800",
        dark: "bg-neutral-800 text-white border-neutral-900",
        steel: "bg-slate-400 text-white border-slate-500",
        fairy: "bg-pink-300 text-neutral-800 border-pink-400",
        normal: "bg-neutral-400 text-white border-neutral-500",
    };  

    const statColorMap = {
        hp: "bg-green-500",
        attack: "bg-red-500",
        defense: "bg-blue-500",
        "special-attack": "bg-purple-500",
        "special-defense": "bg-emerald-500",
        speed: "bg-pink-500",
    };

    return(
        <main className="mx-auto max-w-4xl px-4 py-6 md:py-10 animate-in fade-in duration-500">
            {/* Navigation */}
            <Link href="/pokedex" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 hover:text-black transition-colors mb-6">
                <ArrowLeft size={18} /> Back to Pokedex
            </Link>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                
                {/* LEFT COLUMN: Image & Header */}
                <div className="md:col-span-5 lg:col-span-4">
                    <div className="sticky top-6 space-y-6">
                        <div className="relative aspect-square overflow-hidden rounded-3xl bg-white border border-neutral-100 p-8 shadow-sm group">
                            <span className="absolute right-4 top-4 font-mono text-xl font-bold text-neutral-200">
                                #{data.id.toString().padStart(3, '0')}
                            </span>
                            {sprite && (
                                <img src={sprite} alt={name} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                            )}
                        </div>

                        <div className="text-center md:text-left">
                            <h1 className="text-4xl font-black text-neutral-900">{cap(name)}</h1>
                            <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
                                {data.types?.map((t) => (
                                    <span key={t.type.name} className={`rounded-xl border px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${typeColors[t.type.name] || 'bg-neutral-100'}`}>
                                        {t.type.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: Details & Stats */}
                <div className="md:col-span-7 lg:col-span-8 space-y-6">
                    
                    {/* Info Cards Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="bg-white border border-neutral-100 p-4 rounded-2xl shadow-sm text-center">
                            <Ruler className="mx-auto mb-2 text-neutral-400" size={20} />
                            <div className="text-xs text-neutral-400 font-bold uppercase">Height</div>
                            <div className="text-lg font-bold">{(data.height / 10).toFixed(1)} m</div>
                        </div>
                        <div className="bg-white border border-neutral-100 p-4 rounded-2xl shadow-sm text-center">
                            <Weight className="mx-auto mb-2 text-neutral-400" size={20} />
                            <div className="text-xs text-neutral-400 font-bold uppercase">Weight</div>
                            <div className="text-lg font-bold">{(data.weight / 10).toFixed(1)} kg</div>
                        </div>
                        <div className="bg-white border border-neutral-100 p-4 rounded-2xl shadow-sm text-center">
                            <Zap className="mx-auto mb-2 text-neutral-400" size={20} />
                            <div className="text-xs text-neutral-400 font-bold uppercase">Base Exp</div>
                            <div className="text-lg font-bold">{data.base_experience}</div>
                        </div>
                        <div className="bg-white border border-neutral-100 p-4 rounded-2xl shadow-sm text-center col-span-2 lg:col-span-1">
                            <div className="text-xs text-neutral-400 font-bold uppercase mb-2">Abilities</div>
                            <div className="flex flex-wrap justify-center gap-1">
                                {data.abilities.map((a) => (
                                    <span key={a.ability.name} className="bg-neutral-100 px-2 py-0.5 rounded-md text-[10px] font-bold text-neutral-600">
                                        {cap(a.ability.name)}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* WEAKNESSES Section */}
                    <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-neutral-800 mb-4">Weaknesses</h2>
                        <div className="flex flex-wrap gap-2">
                            {Array.from(weaknesses).map((w) => (
                                <span key={w} className={`rounded-xl border px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${typeColors[w] || 'bg-neutral-100'}`}>
                                    {w}
                                </span>
                            ))}
                        </div>
                    </section>

                    {/* STATS Section */}
                    <section className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-neutral-800 mb-4">Base Stats</h2>
                        <div className="space-y-4">
                            {data.stats?.map((s) => (
                                <div key={s.stat.name} className="group">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1.5">
                                        <span className="text-neutral-400 group-hover:text-black transition-colors">{s.stat.name.replace('-', ' ')}</span>
                                        <span className="text-neutral-900">{s.base_stat}</span>
                                    </div>
                                    <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ease-out ${statColorMap[s.stat.name] || 'bg-neutral-400'}`}
                                            style={{ width: `${Math.min(100, (s.base_stat / 180) * 100)}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}