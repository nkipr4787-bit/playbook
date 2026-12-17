---
name: publish-a-playable-mobile-browser-game-with-live-banner-ads
description: "Use this skill to turn an original game idea into a browser game, publish it on Blogger and integrate mobile banner ads. It covers local testing, optional score tracking, ad placement, payout settings and attracting players."
---

# Publish a playable mobile browser game with live banner ads

## Purpose

Build an original browser game [Source 1, 07:00], publish a publicly playable Blogger post with instructions, tips and an FAQ [Source 1, 04:30], and integrate live banner ads separated from gameplay to reduce accidental taps [Source 1, 06:00].

## When to use

- Use Game DNA from GitHub [Source 1, 01:00] with the Claude app or Open Code and Python [Source 1, 01:30]. Have a computer folder available for the game files [Source 1, 02:00].
- Use a Google account for Blogger, which requires no paid hosting or domain purchase [Source 1, 03:30]. Use Notepad to copy the generated post into Blogger [Source 1, 04:00].
- For online scoring, use Google Sheets and Apps Script under your Google account [Source 1, 04:30] with permission to deploy a web app accessible to anyone [Source 1, 05:00].
- Use an Adsterra publisher account [Source 1, 05:00] and an approved site to obtain the banner codes [Source 1, 05:30].

## Intake questions


1. Do you have a Claude subscription or will you use Open Code, and which computer folder should hold the game?
2. What original game idea, hero, setting, art style, language and screen orientation do you want? Do you have reference screenshots for colors and visual style?
3. Which extras do you want from a coin magnet, a shield against one crash, increasing speed and a score multiplier? Should the game run online with a public leaderboard or offline?
4. What game title, Blogger blog name and preferred blog address should I use, and do you have access to your Google and Adsterra publisher accounts?
5. Which country and payment method should I select for payouts?

## Branching plan based on answers

- If using Claude, upload the intact Game DNA plugin archive [Source 1, 01:30]. If there is no Claude subscription, install Python first and use Open Code with its free models [Source 1, 01:30]. Put the Game DNA folder in its skills folder following the GitHub instructions [Source 1, 02:00].
- If reference screenshots are supplied, use only their visual feel and colors without copying the games [Source 1, 02:30].
- If online play is selected, include a public leaderboard [Source 1, 02:30] [Source 1, 03:00] and deploy the generated Google Sheets code [Source 1, 04:30] [Source 1, 05:00]. For offline play, omit the online leaderboard [Source 1, 02:30] [Source 1, 04:30].
- If the preferred Blogger address is taken, append a number [Source 1, 04:00].
- If a game title or domain uses a famous game's name, remove that name [Source 1, 06:30] [Source 1, 07:00] and give the underlying idea an original twist [Source 1, 07:00].
- Once the site is approved, obtain each banner's code [Source 1, 05:30]. Once the site grows, consider applying for Google AdSense [Source 1, 06:00], including ads between rounds [Source 1, 06:30].

## Step-by-step actions

1. Open the Game DNA GitHub page, select Code, download the ZIP and extract the downloaded archive [Source 1, 01:00]. Locate `gamedna.zip` and leave it compressed [Source 1, 01:30]. In Claude, select Plugins → Add → Upload plugin, choose `gamedna.zip` and upload it [Source 1, 01:30]. Confirm the installation message appears [Source 1, 01:30]. For Open Code, install Python first [Source 1, 01:30] and place the Game DNA folder in the skills folder [Source 1, 02:00].
2. Open a new Claude chat and select the save folder before entering anything [Source 1, 02:00]. Invoke Game DNA with its slash command and describe the browser game in plain language [Source 1, 02:00]. Supply the hero and setting [Source 1, 02:00] [Source 1, 02:30], art style, language and portrait or landscape orientation [Source 1, 02:30]. Select the requested extras from a coin magnet, a shield that absorbs one crash, progressively increasing speed and a combo that multiplies points [Source 1, 02:30]. Supply any reference screenshots and choose online or offline operation [Source 1, 02:30].
3. Open the generated `dist` folder and locate its four files [Source 1, 03:00]. Double-click `index.html` to play locally [Source 1, 03:30]. Identify `bloggerpost.html` for Blogger, `game.zip` for sites such as Netlify or itch.io and `publish.txt` for publishing instructions [Source 1, 03:30]. Request each revision in one sentence and change one thing at a time to preserve working features [Source 1, 03:00].
4. Sign in at blogger.com with the Google account, create a blog, enter its name and choose an address [Source 1, 03:30] ending in `blogspot.com` [Source 1, 04:00]. Create a new post and use the upper-left pencil menu to select HTML view [Source 1, 04:00]. Open `bloggerpost.html` in Notepad, select everything with Ctrl+A, copy with Ctrl+C and paste into Blogger with Ctrl+V [Source 1, 04:00]. Add the title and publish without switching back to normal view [Source 1, 04:00]. Open the published post and retain the generated how-to-play section, tips and FAQ beneath the game [Source 1, 04:30].
5. For online play, open a new Google Sheet, select Extensions → Apps Script and use the small code file generated by Game DNA [Source 1, 04:30]. Paste the code, select Deploy → Web app, set access to anyone and give the resulting link to Game DNA [Source 1, 05:00]. After every round, players enter their names and see their ranking, and the sheet records every score [Source 1, 05:00].
6. Register as an Adsterra publisher [Source 1, 05:00]. Select Add website, paste the blog URL and keep adult ads off [Source 1, 05:30]. Select Banner in two sizes, placing 320 by 50 above the game and 300 by 250 below it [Source 1, 05:30]. Skip pop-under and social-bar ads because they can open pages behind players and drive them away [Source 1, 05:30]. After approval, select Get code beside each ad and copy each code unchanged [Source 1, 05:30].
7. Paste both codes into Claude [Source 1, 05:30] and specify which goes above and below the game [Source 1, 06:00]. Have Game DNA leave space between the banners and gameplay to prevent accidental taps [Source 1, 06:00]. Reopen the Blogger post, remove the old HTML, paste the replacement and select Update [Source 1, 06:00]. Confirm that the game runs and the ads are live [Source 1, 06:00].
8. On the payouts page, select the country and payment method [Source 1, 06:00]. The minimum payout starts at $5 with Paxum or WebMoney [Source 1, 06:00]. Record short clips of funny failures or high scores, post them on TikTok and Reels and put the game link in the profile bio [Source 1, 06:30]. Make more than one game to encourage longer visits [Source 1, 06:30].

## Checks / done criteria

- Confirm `gamedna.zip` remains compressed before uploading it and that Claude reports the plugin is ready [Source 1, 01:30]. Confirm the game plays locally through `index.html` [Source 1, 03:30].
- Confirm the published post opens with the game visible and playable [Source 1, 04:30]. Pasting in normal view prevents the game from appearing [Source 1, 04:30], and switching back to normal view after pasting can break the code [Source 1, 04:00] [Source 1, 04:30].
- Confirm the instructions, tips and FAQ remain below the game because ad networks can reject game-only pages without text [Source 1, 04:30].
- For online scoring, confirm players can enter their names after every round, see their public ranking and have their scores recorded in the sheet [Source 1, 05:00].
- Adsterra approval usually takes under 10 minutes according to the demonstration [Source 1, 05:00]. Obtain the codes only after approval [Source 1, 05:30].
- Confirm adult ads are off, pop-under and social-bar formats are excluded, and the 320 by 50 banner is above the game with the 300 by 250 banner below it [Source 1, 05:30]. Confirm both ads are live, the game still runs and there is space between gameplay and the ads [Source 1, 06:00].
- Check the game title and domain for famous game names [Source 1, 06:30] [Source 1, 07:00]. Using those names risks site removal [Source 1, 07:00].
- Ad revenue depends on attracting players [Source 1, 06:30]. Another game's estimated earnings do not establish what this game will earn [Source 1, 00:30].

## Sources

1. [I Made a Browser Game by Just Talking to AI (and Put Ads on It) (Free Skill)](https://www.youtube.com/watch?v=VHILs_JxzHA&t=30s)
   - [00:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=30s) — The cited earnings of another game are an estimate and do not establish immediate earnings for a new game.
   - [01:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=60s) — Download the Game DNA repository ZIP using GitHub's Code menu and extract the outer archive.
   - [01:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=90s) — Keep gamedna.zip compressed, upload it through Claude's plugin menu and confirm installation. Open Code offers free models and requires Python first.
   - [02:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=120s) — Install the Game DNA folder in Open Code's skills directory or start a Claude chat, select a save folder and invoke Game DNA with a plain-language game idea. The tool asks about the hero and setting.
   - [02:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=150s) — Choose the setting, art style, language, orientation, coin magnet, one-crash shield, increasing speed, combo multiplier and online or offline operation. Reference images guide colors and style without copying.
   - [03:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=180s) — Online play provides a public leaderboard. Request one change at a time in a sentence to protect existing functionality. The generated dist folder contains four files.
   - [03:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=210s) — Play index.html locally, use bloggerpost.html for Blogger, reserve game.zip for other hosts and consult publish.txt for publishing steps. Create a free Blogger blog with a Google account, name and address.
   - [04:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=240s) — Use a blogspot.com address and append a number if necessary. Create a post in HTML view, copy the complete Blogger file from Notepad, paste it, title the post and publish without returning to normal view.
   - [04:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=270s) — Normal editing can break the game. Open the public post and retain instructions, tips and an FAQ to address ad-network rejection of text-free game pages. For online play, open Google Sheets and Apps Script for the generated code.
   - [05:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=300s) — Deploy the leaderboard code as a web app accessible to anyone and return its link to Game DNA. Players enter names after rounds, view rankings and have scores stored in Sheets. Register as an Adsterra publisher. Approval usually takes under 10 minutes.
   - [05:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=330s) — Submit the blog URL, disable adult ads, select a 320 by 50 upper banner and a 300 by 250 lower banner, and avoid pop-under and social-bar formats. Copy both approved ad codes unchanged into Claude.
   - [06:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=360s) — Integrate banners above and below gameplay with separation, replace the Blogger HTML, update and verify live ads and gameplay. Select payout country and method. Paxum or WebMoney minimums start at $5. A growing site can apply for AdSense.
   - [06:30](https://www.youtube.com/watch?v=VHILs_JxzHA&t=390s) — Game DNA supports between-round ads. Revenue depends on players. Promote short gameplay clips through TikTok and Reels, link the game in the bio, create additional games and avoid famous game names.
   - [07:00](https://www.youtube.com/watch?v=VHILs_JxzHA&t=420s) — Using a famous game's name in the title or domain risks site removal. Develop an original variation of the underlying idea.

Curated from Let The Bot Cook's public work. Not affiliated with or endorsed by Let The Bot Cook.
