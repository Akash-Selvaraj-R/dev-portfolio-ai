import { Briefcase, Building, Calendar, Plus } from "lucide-react";

export function ExperienceForm() {
    return (
        <div className="space-y-6">
            <div className="p-4 border border-border rounded-xl bg-secondary/5 relative group">
                <div className="absolute top-4 right-4 text-xs font-bold text-secondary cursor-pointer hover:text-destructive transition-colors">
                    Remove
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <Briefcase className="w-3 h-3" /> Job Title
                        </label>
                        <input
                            type="text"
                            placeholder="Senior Software Engineer"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                            defaultValue="Senior Developer"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <Building className="w-3 h-3" /> Company
                        </label>
                        <input
                            type="text"
                            placeholder="Tech Corp Inc."
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                            defaultValue="Tech Innovators"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Start Date
                        </label>
                        <input
                            type="month"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <div className="space-y-1 relative">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> End Date
                        </label>
                        <input
                            type="month"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                        />
                        <div className="absolute -bottom-5 right-0 flex items-center gap-2">
                            <input type="checkbox" id="current" className="rounded text-primary focus:ring-primary accent-primary" />
                            <label htmlFor="current" className="text-xs text-secondary cursor-pointer">I currently work here</label>
                        </div>
                    </div>
                </div>
                <div className="space-y-1 mt-6">
                    <label className="text-xs font-semibold text-secondary">Description (Bullets)</label>
                    <textarea
                        rows={3}
                        placeholder="- Developed X using Y resulting in Z..."
                        className="w-full px-3 py-2 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary font-mono text-xs"
                    />
                </div>
            </div>

            <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-secondary hover:text-primary hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center gap-2 font-semibold transition-all">
                <Plus className="w-5 h-5" /> Add Another Experience
            </button>
        </div>
    );
}
