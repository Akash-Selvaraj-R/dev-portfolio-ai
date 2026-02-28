import { User, Mail, Phone, Link as LinkIcon, MapPin, AlignLeft } from "lucide-react";

export function PersonalInfoForm() {
    return (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" /> Full Name
                    </label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" /> Email
                    </label>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" /> Phone
                    </label>
                    <input
                        type="tel"
                        placeholder="(555) 123-4567"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" /> Location
                    </label>
                    <input
                        type="text"
                        placeholder="San Francisco, CA"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-primary" /> LinkedIn / GitHub / Portfolio URLs
                </label>
                <input
                    type="url"
                    placeholder="github.com/johndoe, linkedin.com/in/johndoe"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                    <AlignLeft className="w-4 h-4 text-primary" /> Professional Summary
                </label>
                <textarea
                    rows={4}
                    placeholder="A brief summary of your professional background and goals..."
                    className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
                />
                <p className="text-xs text-secondary mt-1">Make it punchy and highlight your core value proposition.</p>
            </div>
        </form>
    );
}
