import { Octokit } from "octokit";

export interface GitHubRepo {
    id: number;
    name: string;
    full_name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    language: string | null;
    topics: string[];
    updated_at: string;
    fork: boolean;
}

export class GitHubService {
    private octokit: Octokit;

    constructor(accessToken: string) {
        this.octokit = new Octokit({ auth: accessToken });
    }

    async getUserRepos(): Promise<GitHubRepo[]> {
        try {
            const { data } = await this.octokit.rest.repos.listForAuthenticatedUser({
                sort: "updated",
                per_page: 100,
                type: "owner", // Fetch repositories owned by the user
            });

            return data.map((repo: any) => ({
                id: repo.id,
                name: repo.name,
                full_name: repo.full_name,
                description: repo.description,
                html_url: repo.html_url,
                stargazers_count: repo.stargazers_count,
                language: repo.language,
                topics: repo.topics || [],
                updated_at: repo.updated_at,
                fork: repo.fork,
            }));
        } catch (error) {
            console.error("Error fetching user repos:", error);
            throw new Error("Failed to fetch repositories from GitHub");
        }
    }

    async getRepoDetails(owner: string, repo: string): Promise<GitHubRepo> {
        try {
            const { data } = await this.octokit.rest.repos.get({
                owner,
                repo,
            });

            return {
                id: data.id,
                name: data.name,
                full_name: data.full_name,
                description: data.description,
                html_url: data.html_url,
                stargazers_count: data.stargazers_count,
                language: data.language,
                topics: data.topics || [],
                updated_at: data.updated_at,
                fork: data.fork,
            };
        } catch (error) {
            console.error(`Error fetching repo details for ${owner}/${repo}:`, error);
            throw new Error(`Failed to fetch repository details for ${owner}/${repo}`);
        }
    }
}
