"use client";

import { useState, useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Check, Search, Filter, Star, Loader2, ArrowRight, Github } from "lucide-react";
import { RepoCardSkeleton } from "@/components/Skeleton";

interface Repo {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    updated_at: string;
    stargazers_count: number;
    language: string | null;
    topics: string[];
}

export default function SelectReposPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [repos, setRepos] = useState<Repo[]>([]);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [selectedLanguage, setSelectedLanguage] = useState<string>("All");

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        } else if (status === "authenticated") {
            fetchRepos();
            fetchSavedSelections();
        }
    }, [status]);

    const fetchRepos = async () => {
        try {
            const res = await fetch("/api/github/repos");
            if (!res.ok) throw new Error("Failed to fetch repositories");
            const data = await res.json();
            setRepos(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchSavedSelections = async () => {
        try {
            const res = await fetch("/api/user/repos");
            if (res.ok) {
                const data = await res.json();
                setSelectedIds(data.map((r: any) => r.repoId));
            }
        } catch (err) {
            console.error("Error fetching saved selections:", err);
        }
    };

    const languages = useMemo(() => {
        const langs = new Set<string>(["All"]);
        repos.forEach((repo) => {
            if (repo.language) langs.add(repo.language);
        });
        return Array.from(langs);
    }, [repos]);

    const filteredRepos = useMemo(() => {
        return repos.filter((repo) => {
            const matchesSearch = repo.name.toLowerCase().includes(search.toLowerCase()) ||
                (repo.description && repo.description.toLowerCase().includes(search.toLowerCase()));
            const matchesLanguage = selectedLanguage === "All" || repo.language === selectedLanguage;
            return matchesSearch && matchesLanguage;
        });
    }, [repos, search, selectedLanguage]);

    const toggleRepo = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    const saveSelection = async () => {
        if (selectedIds.length === 0) return;
        setSaving(true);
        try {
            const selectedRepos = repos
                .filter((r) => selectedIds.includes(r.id.toString()))
                .map((r) => ({
                    repoId: r.id.toString(),
                    repoFullName: r.full_name,
                }));

            const res = await fetch("/api/user/repos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ selectedRepos }),
            });

            if (!res.ok) throw new Error("Failed to save selection");
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (status === "loading" || (loading && repos.length === 0)) {
        return (
            <div className="container mx-auto px-4 py-12 max-w-5xl">
                <div className="mb-8">
                    <div className="h-10 w-64 bg-secondary/20 animate-pulse rounded-lg mb-4" />
                    <div className="h-6 w-96 bg-secondary/20 animate-pulse rounded-lg" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => <RepoCardSkeleton key={i} />)}
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight mb-3">
                        Select <span className="text-primary drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">Repositories</span>
                    </h1>
                    <p className="text-secondary text-lg max-w-2xl">
                        Choose the projects you want to spotlight. We'll use AI to generate stunning
                        descriptions and organize them into your new portfolio.
                    </p>
                </div>
                <div className="glass border border-border/20 rounded-3xl p-4 flex items-center gap-6 shadow-xl relative z-10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                    <div className="text-right">
                        <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Selected</p>
                        <p className="text-2xl font-bold">{selectedIds.length}</p>
                    </div>
                    <div className="h-10 w-[1px] bg-border" />
                    <button
                        onClick={saveSelection}
                        disabled={selectedIds.length === 0 || saving}
                        className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50 active:scale-95 shadow-[0_0_30px_rgba(59,130,246,0.4)] relative z-10"
                    >
                        {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
                        Build Portfolio
                    </button>
                </div>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-8 flex items-center gap-3">
                    <div className="bg-red-500/20 p-2 rounded-lg">!</div>
                    <p className="font-medium">{error}</p>
                </div>
            )}

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-8 relative z-10">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search repositories..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full glass border border-border/20 rounded-2xl pl-12 pr-4 py-3 text-foreground focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                    />
                </div>
                <div className="relative min-w-[200px] group">
                    <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary pointer-events-none group-focus-within:text-primary transition-colors" />
                    <select
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                        className="w-full glass border border-border/20 rounded-2xl pl-12 pr-4 py-3 text-foreground appearance-none focus:ring-2 focus:ring-primary/30 outline-none transition-all cursor-pointer"
                    >
                        {languages.map((lang) => (
                            <option key={lang} value={lang}>{lang}</option>
                        ))}
                    </select>
                </div>
            </div>

            {filteredRepos.length === 0 ? (
                <div className="text-center py-20 bg-card border border-border border-dashed rounded-3xl">
                    <div className="bg-secondary/10 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-secondary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No repositories found</h3>
                    <p className="text-secondary">Try adjusting your search or filters.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredRepos.map((repo) => {
                        const isSelected = selectedIds.includes(repo.id.toString());
                        return (
                            <div
                                key={repo.id}
                                onClick={() => toggleRepo(repo.id.toString())}
                                className={`group relative flex flex-col p-6 rounded-3xl border transition-all duration-300 cursor-pointer overflow-hidden ${isSelected
                                        ? "border-primary/50 bg-primary/10 glass shadow-[0_0_40px_rgba(59,130,246,0.15)] ring-1 ring-primary/30"
                                        : "border-border/20 glass hover:border-primary/30 hover:shadow-2xl hover:-translate-y-1"
                                    }`}
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent transition-opacity duration-300 ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg transition-colors ${isSelected ? "bg-primary text-primary-foreground" : "bg-card text-secondary border border-border group-hover:bg-primary/10 group-hover:text-primary"}`}>
                                            <Github className="h-5 w-5" />
                                        </div>
                                        <h3 className="font-bold text-lg leading-tight">{repo.name}</h3>
                                    </div>
                                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? "bg-primary border-primary" : "border-border"}`}>
                                        {isSelected && <Check className="h-4 w-4 text-primary-foreground" />}
                                    </div>
                                </div>

                                <p className="text-secondary text-sm mb-6 line-clamp-2 flex-grow">
                                    {repo.description || "No description provided."}
                                </p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {repo.language && (
                                            <span className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary/10 text-secondary">
                                                <span className="h-2 w-2 rounded-full bg-primary" />
                                                {repo.language}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1 text-xs font-medium text-secondary">
                                            <Star className="h-3.5 w-3.5 fill-current" />
                                            {repo.stargazers_count}
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-medium text-secondary uppercase tracking-wider">
                                        Updated {new Date(repo.updated_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Counter for mobile */}
            <div className="fixed bottom-6 left-1/2 -translate-x-1/2 md:hidden">
                <button
                    onClick={saveSelection}
                    disabled={selectedIds.length === 0 || saving}
                    className="flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground shadow-2xl transition-all active:scale-95 disabled:opacity-50"
                >
                    {selectedIds.length} Repos selected • Save
                </button>
            </div>
        </div>
    );
}
