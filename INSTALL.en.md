# Installing the Openspace Plugin

The page follows your browser language (French or English); change it any time in Settings → Langue · Language. The steward then writes its summaries, handover notes, method sheets and Council reports in that language.

## What you need
- A Claude account with Claude Code in the cloud (claude.ai/code).
- A new Claude Code session opened on this repository.

## The message to paste into the session
Copy the whole block below, paste it into the session, then send it.

Names, titles, file paths, JSON and the quoted phrases in « » are kept in French on purpose: the steward recognises them exactly as written.

```
Install the Openspace Plugin from this repository. Follow exactly these steps, without doing anything else, and tell me in one line where you are after each one.

1. Read page/kit/regisseur.md in full (these are the steward's instructions) and GUIDE.md.
2. Create the page's artifact with publish_files: title « Openspace », icon « map », files: page/index.html → index.html, page/css/openspace.css → css/openspace.css, page/js/openspace.js → js/openspace.js, page/img/logo.png → img/logo.png, page/img/parchemin.png → img/parchemin.png, page/img/recrue.png → img/recrue.png, page/kit/regisseur.md → kit/regisseur.md, page/kit/suivi-client.md → kit/suivi-client.md. Note its identifier (slug): that is <page>.
3. Declare its capabilities with declare_capabilities (after read_declaration): {"db":{"rules":[{"path":"","read":"owner","write":"owner"}]},"mcp":{"servers":[{"server":"Claude Code Remote","tools":["fire_trigger"]}]},"downloads":true}. The page's database can be read and changed by me only.
4. Create the steward's session with create_session: title « Openspace · Régisseur (<jour mois>) » (<jour mois> = today's day and month, e.g. 19 décembre), model sonnet, tags ["openspace"], append_system_prompt = the « Prompt système du régisseur » block from regisseur.md, replacing « <page : recopie ici l'identifiant de ta propre page> » with <page>, prompt = « Installation en cours. Réponds seulement « Prêt. », sans rien faire d'autre. » (its first real pass will come when I press Refresh)
5. Create its scheduled task with create_trigger: name « Openspace · Régisseur (passages) », cron « CRON_TZ=<my IANA time zone> 0 6-22/2 * * * » (ask me for my time zone if you don't know it), prompt « Passage du régisseur. », persistent_session_id = the steward's session, initiation human_request.
6. Write in the page's database (db_write, artifact <page>) the document config/regisseur: {session: <steward's session>, routine: <scheduled task>, depuis: <now in ISO format>, taille: 0}.
7. Give me the page's link (https://claude.ai/artifact/<page>) and remind me of the 3 steps from the guide: open the page, enter my first name and tick the powers in More → Settings, then press Refresh.

Rules: you create only one artifact, one session and one scheduled task. You delete nothing, pay for nothing, share nothing. If a step fails, stop and explain the error to me in one sentence.
```

## Next (2 minutes)
1. Open the page link given at the end.
2. On a phone: **More → Settings**; on a computer: **Settings** at the top right. Scroll down to **Steward powers**, type your first name, tick what you agree to, then press **Confirm these powers** **twice**.
3. Press **Refresh**: the steward makes its first real pass and your village fills up with your sessions.
