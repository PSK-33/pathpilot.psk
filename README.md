# PathPilot — Goal Oriented Planner

A responsive career-planning web app with AI-powered recommendations.

## Run the web app

Requires Node.js 18 or newer. Copy `.env.example` to `.env`, set the initial admin credentials, optionally add your OpenAI API key, then start the server from the project folder:

```powershell
Copy-Item .env.example .env
notepad .env
node server.js
```

Set `INITIAL_ADMIN_USERNAME` and a unique `INITIAL_ADMIN_PASSWORD` of at least 12 characters in `.env`. On first startup, the server stores the password as a hash in `data/credentials.json`. If the credentials file already exists, it remains authoritative; to reset the admin account, stop the server, remove that file, update `.env`, and restart. The credentials and session files are ignored by Git.

For AI recommendations, replace `replace_with_your_openai_api_key` with a valid key from your OpenAI account. The server reads `OPENAI_API_KEY` from `.env` or its environment and sends recommendation requests to OpenAI. Optionally set `OPENAI_MODEL` to use another model available to your account; the default is `gpt-4o-mini`. Never put the API key in browser code or share it publicly. Keep the server running and open `http://127.0.0.1:3000`; opening `index.html` directly will not enable AI recommendations because the browser must call the server endpoint.

## Features

- Create career goals with optional target dates.
- Edit a goal's title or target date at any time without changing its milestones or linked tasks.
- Build a career roadmap by adding milestones to each goal in the app and checking off completed steps.
- Add weekly tasks, optionally linked to a goal, and check off completed work.
- Mark a goal complete by finishing all its milestones, then remove it manually; removing a goal also deletes its linked tasks after confirmation.
- Request AI-generated career recommendations based on your goals, milestones, and tasks; add suggestions to a roadmap or weekly plan.
- Track current and best daily streaks from task and milestone completions.
- Track goal counts, milestone completion, and overall progress at a glance.
- Keep goals and tasks in browser local storage between visits.
- Navigate directly to each planning area on desktop or mobile.

Your goals, milestones, and tasks are sent to OpenAI only when you request recommendations. The OpenAI API key stays on the server. Workspace data remains in the browser's local storage.
