import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";
import { PersonalInfoForm } from "@/components/resume/PersonalInfoForm";
import { ExperienceForm } from "@/components/resume/ExperienceForm";
import { EducationForm } from "@/components/resume/EducationForm";
import { SkillsProjectsForm } from "@/components/resume/SkillsProjectsForm";
import { ResumePreview } from "@/components/resume/ResumePreview";

export default async function ResumeBuilderPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/");
    }

    return (
        <main className="min-h-screen bg-background pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <header className="mb-12 flex items-center justify-between border-b border-border pb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/dashboard"
                            className="p-2 border border-border rounded-full hover:bg-secondary/20 transition-colors"
                            aria-label="Back to dashboard"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight flex items-center gap-3">
                                <FileText className="w-10 h-10 text-primary" />
                                Resume <span className="text-primary">Builder</span>
                            </h1>
                            <p className="mt-2 text-lg text-secondary">
                                Create a stunning, print-ready resume using your developer profile.
                            </p>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left side: Form Placeholders */}
                    <div className="space-y-8">
                        <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
                            <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Personal Information</h2>
                            <PersonalInfoForm />
                        </div>

                        <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
                            <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Experience</h2>
                            <ExperienceForm />
                        </div>

                        <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
                            <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Education</h2>
                            <EducationForm />
                        </div>

                        <div className="p-6 bg-card border border-border rounded-2xl shadow-sm">
                            <h2 className="text-xl font-bold mb-6 border-b border-border pb-4">Skills & Projects</h2>
                            <SkillsProjectsForm />
                        </div>
                    </div>

                    {/* Right side: Preview & PDF tools */}
                    <ResumePreview />
                </div>
            </div>
        </main>
    );
}
