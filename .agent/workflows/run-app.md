---
description: How to run the DevPortfolio AI application
---

To get the application up and running correctly, follow these steps:

### 1. Environment Configuration
Create a `.env` file in the root directory (if it doesn't exist) and add your credentials:

```env
# GitHub OAuth Credentials
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=a_random_very_long_string_here

# Database Configuration (Postgres/SQLite)
DATABASE_URL="file:./dev.db"

# AI Configuration
GEMINI_API_KEY=your_google_gemini_api_key
```

> [!IMPORTANT]
> You can get GitHub credentials by creating an OAuth App in **GitHub Settings > Developer Settings**. 
> Set the callback URL to: `http://localhost:3000/api/auth/callback/github`

### 2. Database Setup
// turbo
Run the following commands to initialize your database:
```bash
npx prisma generate
npx prisma db push
```

### 3. Launch Development Server
// turbo
Initialize the app and start building:
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).
