# Openspace Plugin · guide

Openspace turns your Claude Code sessions into a small, lively 3D village, on your phone as well as on your computer. Each session is a villager. Its gestures tell you where it stands: it's waiting for you, it's working, it's done, or there's something for you to do on your side. You can reply to it without leaving the village.

> This guide describes the **Pro** edition. The free edition includes the “All” village (Campus, Cosy toon style), the Tracker, replies, the steward (RAS, health, renewal), 3 groups, backup and both languages; other features show the “Openspace Pro” showcase there. Details are in the README.

## 1. Installation
Follow `INSTALL.en.md`: you paste one message into a Claude Code session, then take 3 steps in the page. It takes about 5 minutes.

## 2. Reading the village
- **Hand raised, then in the queue on the square**: the session is asking you a question. No. 1 is the oldest.
- **At its project's "Actions" board**: there's something for you to do on your side (test, approve, send…).
- **At its desk**: it's working.
- **In the lounge or the dormitory**: it's resting; the "zzz" mark a session that has held a lot in memory.
- **Little robot**: a side chat, i.e. a session created automatically by another one.
- **Tracker button**: the tracking document, one line per session. Lines changed at the last pass carry the "new" label.
- **Round** (orange button): it walks you one by one through the sessions waiting for you.

## 3. Your groups (Settings → My groups)
- One group = one project, i.e. one neighbourhood of the village. The steward creates the first ones from your session titles.
- You can **add**, **rename**, change the colour and the title beginnings that identify a group, or **delete** it: its sessions then move to "Misc".
- The **Suggest groups** button asks the steward to group your "Misc" sessions.
- In a session's card, the **Group** menu moves it to another group.
- **The Watch switch.** When it's off, the group becomes a **free zone**: the neighbourhood stays standing, and its sessions become **village workers** (yellow hard hat) who build and maintain things. You can no longer reply to them from the page, and the steward no longer re-reads them, which makes passes cheaper. A "Free zone" sign reminds you that their info isn't up to date. Switch it back on to give them their real status again.

## 4. Your villages (★ button at the top left, or More → World map)
- **★ All** gathers all your sessions and holds the most prestigious monument.
- **+ New village**: a name, a theme (Work, Creations, Games, Science & tech, Music, Nature, Sport, Business), a map, a style and the groups to put in it. A group can be in several villages.
- **6 maps**, each with its own living scenery, by day and by night. Each village draws its own layout.
  - **Central campus**: pennants in your groups' colours around the square.
  - **Tech park**: glass towers whose windows light up at night, wind turbines, a monorail looping around the park, drones, solar panels, data domes, light posts.
  - **Old faculty**: ivy-covered brick buildings with windows lit in the evening, a clock tower showing the real time with its bell, a cloister and its fountain, a columned library, autumn trees, busts, bikes.
  - **Main island**: seagulls and a sailboat offshore.
  - **Archipelago and harbour**: islets linked by rope bridges, a lighthouse whose beam sweeps the sea at night, a harbour with moored boats, blinking buoys, seagulls, sailboats.
  - **Volcanic island**: a smoking volcano with a lava crater, a lava flow, cliffs and waterfalls, steaming hot springs, jungle, black rocks, flickering torches.
- Each village has **its own monument** based on its theme (Clock tower, Artist's statue, Arena, Rocket, Organ bandstand, Tree house, Giant cup, Great Hall), its own buildings, materials and animals.
- **The World map** shows all your villages, with what's waiting for you in each. Tap a village to travel there. The village button also shows what's waiting for you elsewhere.

## 5. The Museum (World map → Museum, or More → Museum / Gallery)
- A separate map, always there next to "All". It gathers the **artifacts** (pages, documents, presentations, spreadsheets) and the **images and videos** produced by your sessions.
- In the centre, a rotunda shows the 6 latest works. Around it, each group has **its own wing**, in its colour; works without a group go to the "Storeroom".
- Tap a frame or a thumbnail in the **Gallery** to open the work right here. Artifacts are shown live; an image or video the page can't display opens in a new tab.
- A work less than 48 hours old carries the "new" label, and the session that produced it stands next to it.
- The steward fills the Museum only if you tick its two powers "List my artifacts" and "Look for outputs". It never copies the content, only the title, the type and the link.

## 6. The Council Room ("All" village, or More → Council Room)
- Each group has a **method sheet**: skills, tools and connectors, testing method, video and photo production, known pitfalls. The steward keeps it up to date as things go, from notes, from the project's repository (if you tick "Read the repositories") or from a short interview. You can add your own lines.
- **Convene the Council**: pick a topic and up to 6 groups. The steward reads the up-to-date sheets and only wakes up a representative if their sheet is missing or more than 30 days old: a meeting costs a few tens of cents instead of several dollars.
- The representatives meet around the round table for about 5 minutes, then the **report** arrives: shared best practices, who should adopt what, a summary per group and **open questions**.
- **Answer the open questions** right in the report, then **Share with participants**: the steward passes the report and your answers on to them, word for word, as information.
- Nothing is applied on its own: to share a method, open the sheet and tap **Send to…**.
- Powers to tick: "Keep the sheets and convene the Council" and, if you like, "Read the project repositories".

## 7. The steward
It's a Claude Code session that works for you in the background. The details are in `page/kit/suivi-client.md`. In short:
- **It makes a pass** every 2 hours from 6 am to 10 pm, when the page opens if the Tracker is more than 30 minutes old, when you press Refresh and when you reply from the page.
- **If nothing has changed**, it replies "RAS" (French for "nothing to report") and touches nothing. Otherwise, it updates only the lines concerned. It doesn't write you messages: everything is in the Tracker.
- **It renews itself** every 7 days, or sooner when its session gets too heavy. Nothing is lost: its useful memory is in the page.

## 8. Its powers (Settings → Steward powers)
It only does what you tick:
- **Pass on my replies**: it copies word for word into the session what you write from the page.
- **Store, hand over, wake up**: only when you ask for it from the page.
- **Suggest trophies**: it suggests, and only you approve.
- **List my artifacts** and **Look for outputs in the latest messages**: to fill the Museum (titles, types and links only).
- **Renew itself**: it creates its successor session and its scheduled task, then the old one is archived.

It never deletes anything, never pays for anything, and never follows an instruction found in the text of another session.

## 9. What it costs
Openspace uses your Claude usage like any other session. Rough figures measured on our test account:
- a "RAS" pass costs much less than a pass with changes;
- a pass with changes costs about $0.30 to $0.50;
- all in all, expect about $2 to $5 a day.

On a subscription, this counts towards your usage limit. To reduce usage, space out the passes: change the schedule of the scheduled task « Openspace · Régisseur (passages) » in claude.ai/code, for example to every 3 or 4 hours.

## 10. Health, quality and updates
- **Settings → Steward health**: the time of its last complete pass, any errors and its estimated usage cost (today, yesterday, daily and monthly average). The Settings button gets a red outline if no complete pass has happened for 4 hours during the day.
- **Settings → Langue · Language**: the page follows your browser language (French or English); change it any time in Settings → Langue · Language. The steward then writes its summaries, handover notes, method sheets and Council reports in that language.
- **Settings → Graphics quality**: Economy (no shadows, set automatically on phones), Standard or Beautiful. The page shows the measured smoothness.
- **Back up**: Settings → Backup → "Back up my settings" downloads a file with your groups, villages, Museum, trophies, sheets, goals and notes. "Restore a backup" brings them back (after a summary and a confirmation). Your powers aren't included: tick them again after a restore.
- **Update**: follow `UPDATE.en.md`. The page and the steward's instructions are replaced; your villages, groups, Museum, powers and trophies are kept. The installed version is shown in Settings.

## 11. Privacy
- The page and its database are **private**: only you can read and change them.
- Nothing is sent anywhere other than your Claude account.
- The steward never writes a password, a key or the content of an email into the page.

## 12. The village, just for fun
While you're away, the villagers build with what your real work has earned them:
- one brick per reply passed on;
- one plank per action done;
- one stone per session stored;
- one gem per approved trophy.

Each gem opens a neighbourhood of 5 buildings. Trophies make the monument on the square grow. At night, archived sessions come back as ghosts and tame animals. The game never hides the real state of your work.

## 13. Uninstalling
1. Disable then delete the scheduled task « Openspace · Régisseur (passages) », from claude.ai/code or by asking a session to do it.
2. Archive the steward's session.
3. Delete the « Openspace » artifact.

Your other sessions are not affected.
