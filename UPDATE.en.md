# Updating the Openspace Plugin

Your page keeps everything: villages, groups, Museum, powers, trophies and settings live in its database, which is not touched. Only the page and the steward's instructions change.

## The message to paste
Open a new Claude Code session on the pack's repository (up-to-date version), paste this block and send it.

File paths, the title « Openspace », the connector name and the JSON are kept exactly as they are: they must match what is already installed.

```
Update my Openspace Plugin from this repository. Follow exactly these steps, without doing anything else, and tell me in one line where you are after each one.

1. Read VERSION, CHANGELOG.md and page/kit/regisseur.md.
2. Find my Openspace page among my artifacts (title « Openspace »). If you find several or none, ask me for its link. Note its identifier: that is <page>.
3. list_files on <page>, then publish_files on <page> (mode patch, base_version = the version you read) with: page/index.html → index.html, page/css/openspace.css → css/openspace.css, page/js/openspace.js → js/openspace.js, page/kit/regisseur.md → kit/regisseur.md, page/kit/suivi-client.md → kit/suivi-client.md, page/img/logo.png → img/logo.png, page/img/parchemin.png → img/parchemin.png, page/img/recrue.png → img/recrue.png. Do not remove any other file.
4. read_declaration on <page>: it must contain the database (read and write reserved for the owner), the « Claude Code Remote » connector with fire_trigger, and downloads (for the backup). If it does not, declare exactly {"db":{"rules":[{"path":"","read":"owner","write":"owner"}]},"mcp":{"servers":[{"server":"Claude Code Remote","tools":["fire_trigger"]}]},"downloads":true}.
5. Do not touch the database, the steward's session or its scheduled task: the steward reads its new instructions on its own at its next pass.
6. Tell me the installed version and summarise CHANGELOG.md in 5 lines.

Rules: you create, delete and share nothing. If a step fails, stop and explain the error to me in one sentence.
```

## Next
Open your page and check the line « Openspace Plugin · version … » in **Settings**. Press **Refresh**: at the next pass, the steward shows the same version.

The page follows your browser language (French or English); change it any time in Settings → Langue · Language. The steward then writes its summaries, handover notes, method sheets and Council reports in that language.
