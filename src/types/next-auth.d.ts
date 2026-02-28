import { DefaultSession } from "next-auth";

declare module "next-auth" {
    interface Session {
        accessToken?: string;
        user: {
            id: string;
            username?: string;
            githubId?: string;
        } & DefaultSession["user"];
    }

    interface User {
        username?: string;
        githubId?: string;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        accessToken?: string;
        username?: string;
        githubId?: string;
    }
}
