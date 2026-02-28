import { Terminal, Github, Code, Plus } from "lucide-react";

export function SkillsProjectsForm() {
    return (
        <div className="space-y-8">
            <div className="space-y-4">
                <h3 className="font-semibold text-sm flex items-center gap-2 border-b border-border pb-2"><Terminal className="w-4 h-4" /> Technical Skills</h3>
                <textarea
                    rows={3}
                    placeholder="React, Next.js, TypeScript, Node.js..."
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <p className="text-xs text-secondary">Comma-separated list of your top skills.</p>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-2">
                    <h3 className="font-semibold text-sm flex items-center gap-2"><Code className="w-4 h-4" /> Featured Projects</h3>
                    <button className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                        <Github className="w-3 h-3" /> Sync repos
                    </button>
                </div>

                <div className="p-4 border border-border rounded-xl bg-secondary/5 relative group space-y-3">
                    <div className="absolute top-4 right-4 text-xs font-bold text-secondary cursor-pointer hover:text-destructive transition-colors">
                        Remove
                    </div>
                    <div>
                        <input
                            type="text"
                            placeholder="Project Name"
                            defaultValue="DevPortfolio AI"
                            className="w-full px-3 py-1.5 text-sm font-bold border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            placeholder="github.com/..."
                            defaultValue="github.com/demo/dev-portfolio"
                            className="w-full px-3 py-1.5 text-xs text-primary border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary mb-2"
                        />
                        <textarea
                            rows={3}
                            placeholder="- Built full stack app..."
                            className="w-full px-3 py-2 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary font-mono text-xs"
                        />
                    </div>
                </div>

                <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-secondary hover:text-primary hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center gap-2 font-semibold transition-all">
                    <Plus className="w-5 h-5" /> Add Manual Project
                </button>
            </div>
        </div>
    );
}
