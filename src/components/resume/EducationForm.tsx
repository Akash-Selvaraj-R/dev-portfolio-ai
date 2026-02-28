import { GraduationCap, Landmark, Plus } from "lucide-react";

export function EducationForm() {
    return (
        <div className="space-y-6">
            <div className="p-4 border border-border rounded-xl bg-secondary/5 relative group">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <Landmark className="w-3 h-3" /> Institution
                        </label>
                        <input
                            type="text"
                            placeholder="University of Technology"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary flex items-center gap-1">
                            <GraduationCap className="w-3 h-3" /> Degree / Field
                        </label>
                        <input
                            type="text"
                            placeholder="B.S. Computer Science"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-secondary">Graduation Year</label>
                        <input
                            type="number"
                            min="1950" max="2050" step="1"
                            placeholder="2020"
                            className="w-full px-3 py-1.5 text-sm border border-border rounded bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                        />
                    </div>
                </div>
            </div>

            <button className="w-full py-3 border-2 border-dashed border-border rounded-xl text-secondary hover:text-primary hover:border-primary/50 hover:bg-primary/5 flex items-center justify-center gap-2 font-semibold transition-all">
                <Plus className="w-5 h-5" /> Add Another Education
            </button>
        </div>
    );
}
