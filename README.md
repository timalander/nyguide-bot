# NYGuide Bot

NYGuide Bot is a small, non-commercial Reddit Developer Platform (Devvit) app
for NYC-focused communities. A moderator can run **Post NYC resource
recommendations** from a post's overflow menu. The bot reads only that post's
title and body, chooses a relevant set of curated resources, and adds them as a
comment.

The app deliberately does not scrape Reddit, call external APIs, profile users,
or store personal/post data. Recommendations come from a small source-controlled
list of official NYC and MTA links.

## Features

- Moderator-initiated comments only; no unsolicited posting
- Topic matching for housing, transit, jobs, food assistance, and recreation
- General NYC 311 and ACCESS NYC fallback resources
- Transparent disclosure in every bot comment
- No secrets, database, analytics, or external services

## Run on Devvit

Requirements: Node.js 22.2+ and a Reddit account enrolled in Devvit.

```bash
npm install
npm run login
npm run dev
```

The Devvit CLI asks which development subreddit to use. Install the playtest
version there, open a post's three-dot menu as a moderator, and select the bot's
menu action.

Before uploading, verify the app name in `devvit.json` is available to your
Devvit account, then run:

```bash
npm run type-check
npm run upload
```

## Permissions

The app requests only the Reddit permission required to read a selected post
and submit its resource comment. The menu action is restricted to moderators.

## License

MIT
