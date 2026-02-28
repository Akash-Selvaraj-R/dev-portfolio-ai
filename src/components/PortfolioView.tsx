"use client";

import { useEffect, useState, useMemo } from "react";
import { useSession } from "next-auth/react";
import {
    BarChart, Bar, XAxis, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from "recharts";
import {
    Loader2, ExternalLink, Award, Settings2, Eye,
    Palette, Edit3, Save, Check, Globe, Github, Download, Printer
} from "lucide-react";

interface PortfolioData {
    repoName: string;
    summary: string;
    skills: string[];
    badges: string[];
    stats: {
        commits: number;
        languages: { name: string; value: number }[];
    };
}

type Theme = "modern" | "light" | "minimal" | "professional";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

export default function PortfolioView() {
    const { data: session } = useSession();
    const [data, setData] = useState<PortfolioData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [theme, setTheme] = useState<Theme>("modern");
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState<PortfolioData[]>([]);
    const [savingTheme, setSavingTheme] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch portfolio data
                const res = await fetch("/api/portfolio/generate");
                if (!res.ok) throw new Error("Failed to generate portfolio data");
                const json = await res.json();
                setData(json);
                setEditData(json);

                // Fetch user's saved theme
                const themeRes = await fetch("/api/user/theme");
                if (themeRes.ok) {
                    const { theme: savedTheme } = await themeRes.json();
                    setTheme(savedTheme);
                }
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (session) {
            fetchData();
        }
    }, [session]);

    const aggregatedLanguages = useMemo(() => {
        const langs = data.reduce((acc: any[], repo) => {
            repo.stats.languages.forEach((lang) => {
                const existing = acc.find((l) => l.name === lang.name);
                if (existing) {
                    existing.value += lang.value;
                } else {
                    acc.push({ ...lang });
                }
            });
            return acc;
        }, []);
        return langs.sort((a, b) => b.value - a.value).slice(0, 6);
    }, [data]);

    const commitStats = data.map((repo) => ({
        name: repo.repoName.split("/")[1],
        commits: repo.stats.commits,
    }));

    const handleSaveEdit = (idx: number, newSummary: string) => {
        const newData = [...editData];
        newData[idx].summary = newSummary;
        setEditData(newData);
    };

    const finalizeEdits = () => {
        setData(editData);
        setIsEditing(false);
    };

    const handleThemeChange = async (newTheme: Theme) => {
        setTheme(newTheme);
        setSavingTheme(true);
        try {
            await fetch("/api/user/theme", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ theme: newTheme }),
            });
        } catch (err) {
            console.error("Failed to save theme:", err);
        } finally {
            setSavingTheme(false);
        }
    };

    const handleDownload = () => {
        window.print();
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px] gap-6 bg-card rounded-3xl border border-border">
                <div className="relative h-20 w-20">
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                    <div className="absolute inset-4 rounded-full border-4 border-primary/10 border-b-primary animate-spin-reverse" />
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-bold mb-2">AI Architect at Work</h3>
                    <p className="text-secondary animate-pulse max-w-xs mx-auto">
                        Analyzing your code structure and generating a professional showcase...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-12 text-center bg-red-500/5 border border-red-500/20 rounded-3xl text-red-500">
                <h3 className="text-xl font-bold mb-2">Architectural Failure</h3>
                <p className="opacity-80 mb-6">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="bg-red-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-600 transition-colors"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-10 print:space-y-0">
            {/* Control Bar - Hidden during print */}
            <div className="flex flex-wrap items-center justify-between gap-6 bg-card border border-border p-4 rounded-3xl shadow-sm sticky top-20 z-40 glass print:hidden">
                <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-xl text-primary">
                        {savingTheme ? <Loader2 className="h-5 w-5 animate-spin" /> : <Palette className="h-5 w-5" />}
                    </div>
                    <div className="flex gap-2">
                        {(["modern", "light", "minimal", "professional"] as Theme[]).map((t) => (
                            <button
                                key={t}
                                onClick={() => handleThemeChange(t)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${theme === t
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-secondary/10 text-secondary"
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border border-border hover:bg-secondary/10"
                    >
                        <Printer className="h-4 w-4" />
                        Export PDF
                    </button>

                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${isEditing
                            ? "bg-accent text-white shadow-lg shadow-accent/20"
                            : "border border-border hover:bg-secondary/10"
                            }`}
                    >
                        {isEditing ? <Eye className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
                        {isEditing ? "Preview Mode" : "Edit Details"}
                    </button>

                    {isEditing && (
                        <button
                            onClick={finalizeEdits}
                            className="flex items-center gap-2 bg-primary px-5 py-2.5 rounded-xl text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20"
                        >
                            <Save className="h-4 w-4" />
                            Save Changes
                        </button>
                    )}
                </div>
            </div>

            {/* Portfolio Content */}
            <div id="portfolio-canvas" className={`transition-all duration-500 print:text-black print:bg-white ${theme === "minimal" ? "max-w-4xl mx-auto" : ""
                }`}>
                {/* Profile Card Refined */}
                <div className={`mb-12 p-10 rounded-[32px] border transition-all ${theme === "modern" ? "bg-slate-900 border-slate-800 text-white shadow-2xl" :
                        theme === "light" ? "bg-white border-slate-100 shadow-xl" :
                            theme === "minimal" ? "bg-transparent border-none px-0" :
                                "bg-slate-50 border-slate-200"
                    } print:border-none print:shadow-none print:bg-white print:text-black`}>
                    <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                        <img
                            src={session?.user?.image || ""}
                            className="h-24 w-24 rounded-3xl border-4 border-primary ring-4 ring-primary/20 shadow-2xl print:shadow-none"
                            alt="Profile"
                        />
                        <div className="flex-1">
                            <h2 className="text-3xl font-black tracking-tight mb-2">
                                {session?.user?.name}
                                <span className="text-primary ml-2">.</span>
                            </h2>
                            <p className={`text-lg mb-6 ${theme === "modern" ? "text-slate-400" : "text-slate-600"} print:text-slate-700`}>
                                Senior Full Stack Engineer & Open Source Contributor
                            </p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-3 print:hidden">
                                <span className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold ring-1 ring-primary/20">
                                    <Github className="h-3 w-3" /> @{session?.user?.username}
                                </span>
                                <span className="flex items-center gap-2 px-4 py-1.5 bg-green-500/10 text-green-500 rounded-full text-xs font-bold ring-1 ring-green-500/20">
                                    <Globe className="h-3 w-3" /> Available for hire
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                            <div className="p-4 rounded-2xl bg-secondary/5 border border-border text-center print:border-slate-200">
                                <p className="text-2xl font-black">{data.length}</p>
                                <p className="text-xs font-bold text-secondary uppercase tracking-widest">Projects</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-secondary/5 border border-border text-center print:border-slate-200">
                                <p className="text-2xl font-black">{data.reduce((a, b) => a + b.stats.commits, 0)}</p>
                                <p className="text-xs font-bold text-secondary uppercase tracking-widest">Commits</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts & Insights - Hidden or Styled for Print */}
                {theme !== "minimal" && (
                    <div className="grid md:grid-cols-2 gap-8 mb-12 print:hidden">
                        <div className="bg-card p-8 rounded-[32px] border border-border shadow-sm">
                            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                Language Expertise
                            </h3>
                            <div className="h-[280px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={aggregatedLanguages}
                                            innerRadius={70}
                                            outerRadius={90}
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {aggregatedLanguages.map((_, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "12px", color: "#fff" }}
                                            itemStyle={{ color: "#fff" }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="bg-card p-8 rounded-[32px] border border-border shadow-sm">
                            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                Development Pulse
                            </h3>
                            <div className="h-[280px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={commitStats}>
                                        <XAxis dataKey="name" hide />
                                        <Tooltip
                                            cursor={{ fill: "rgba(59,130,246,0.05)" }}
                                            contentStyle={{ backgroundColor: "#0f172a", border: "none", borderRadius: "12px", color: "#fff" }}
                                        />
                                        <Bar dataKey="commits" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}

                {/* Repositories Showcase */}
                <div className={`grid gap-8 ${theme === "minimal" ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
                    } print:grid-cols-1`}>
                    {editData.map((repo, idx) => (
                        <div
                            key={idx}
                            className={`group relative p-8 rounded-[32px] border transition-all duration-300 hover:scale-[1.02] ${theme === "modern" ? "bg-slate-900 border-slate-800 text-white" :
                                    theme === "light" ? "bg-white border-slate-100 shadow-md" :
                                        theme === "minimal" ? "bg-card border-border border-l-4 border-l-primary" :
                                            "bg-card border-border shadow-sm"
                                } print:border-slate-200 print:bg-white print:text-black print:shadow-none print:break-inside-avoid print:mb-8`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors">
                                        {repo.repoName.split("/")[1]}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {repo.badges.map((badge, bIdx) => (
                                            <span key={bIdx} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${theme === "modern" ? "bg-primary/20 text-primary ring-1 ring-primary/30" : "bg-primary/10 text-primary"
                                                } print:bg-slate-100 print:text-slate-800 print:ring-0`}>
                                                <Award className="w-3 h-3" />
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity print:hidden">
                                    <button className="p-2.5 bg-secondary/5 hover:bg-primary hover:text-white rounded-xl border border-border transition-all">
                                        <ExternalLink className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {isEditing ? (
                                <textarea
                                    value={repo.summary}
                                    onChange={(e) => handleSaveEdit(idx, e.target.value)}
                                    className="w-full h-32 bg-secondary/5 border border-primary/30 rounded-2xl p-4 text-sm resize-none focus:ring-2 focus:ring-primary outline-none text-foreground"
                                />
                            ) : (
                                <p className={`text-base leading-relaxed mb-8 h-20 line-clamp-3 ${theme === "modern" ? "text-slate-400" : "text-slate-600"
                                    } print:text-slate-700 print:h-auto print:line-clamp-none`}>
                                    {repo.summary}
                                </p>
                            )}

                            <div className="flex flex-wrap gap-1.5">
                                {repo.skills.map((skill, sIdx) => (
                                    <span key={sIdx} className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition-all ${theme === "modern" ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-card border-border text-secondary group-hover:border-primary group-hover:text-primary"
                                        } print:border-slate-300 print:bg-white print:text-slate-800`}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
