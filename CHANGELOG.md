# Changelog

## Unreleased

- **Template → Get Many**: new **Filters → Folder** lists only the templates in one folder of the app's Templates page, by its name or ID. Each template's `folder` says which one it is in.

## 0.1.8 (27 Dec 2026)

- **Social Post → Create**: **Captions per Platform** also takes Bluesky, Buffer, Pinterest and Threads.
- **Social Analytics Report**: the **Platforms** filter also takes Bluesky, Pinterest and Threads. Buffer isn't in this list because it gives JamFrame no post numbers.
- The README says a render's `warnings` also list a text that is too long for its box, with about how many characters fit.

## 0.1.7 (4 Dec 2026)

- **Template Parameters**: a video template's voiceover script shows as a field named "voiceover (voiceover script)". The script already says each render's values (its `{{placeholders}}`), so leave the field empty to keep it; fill it to send new words for this render, a paragraph per page. Add `voiceover.voice` or `voiceover.speed` under **Additional Modifications** to change the voice.

## 0.1.6 (2 Dec 2026)

- **Template Parameters**: a template's table shows as a field named with its columns. Map a list of objects keyed by those columns (an expression such as `{{ $json.line_items }}`), or type the rows as text, one per line with cells split by `|`.

## 0.1.5 (1 Dec 2026)

- **Render Template** makes WebM videos and animated GIFs as well as MP4. WebM has sound and smaller files for the web (up to 120 seconds); a GIF loops, has no sound and can be up to 30 seconds long.
- New video options for MP4, WebM and GIF: **Frame Rate** (`frameRate`), **Length** (`length`), **From** and **To** (`from`, `to`: render only part of the video) and **Split Pages** (`splitPages`: one video per page, with each one's length in `durations`). **Quality** now works for videos too (for a GIF it sets the number of colours), and **Subtitles File** works with WebM.
- New **File Name** option (`response.name`), for every format: the links end in the name and downloaded files keep it. The output's `name` is the cleaned name.
- Downloaded WebM and GIF files get the right file type.
- **Render Job → Wait** and **Wait for Completion** keep waiting only while a job is `queued` or `running`, and only `succeeded` counts as done. A canceled job stops with "The render job was canceled. No credits were charged.", and a status the node doesn't know stops with an error that names it, instead of waiting until the timeout.

## 0.1.4 (27 Nov 2026)

- **Render → Get** and the README say files are kept as the organization's Data retention setting says (90 days by default; they said 8 days). The README also names `filesExpireAt` and `filesDeleted` in the render log.

## 0.1.3 (18 Nov 2026)

- **Template → Generate with AI** says it costs 15 to 30 AI credits (it said 5), as JamFrame now charges for a new design. The README says the same.
- The README says background removal costs 8 AI credits when an image model does the cut-out (it said 4).

## 0.1.2 (14 Nov 2026)

- Template Parameters stay hidden until a template is picked. In 0.1.1 n8n still showed its own red "No parameters found" message before a template was chosen. A template that really has no parameters still says so.

## 0.1.1 (14 Nov 2026)

- Template Parameters no longer shows a red "This template has no parameters" error before a template is picked. The note above the fields says which case it is: pick a template, or the template has no parameters.
- The API key hint points to **Developers → API Keys** in the app (it said Settings → API keys).

## 0.1.0 (14 Nov 2026)

- JamFrame node: Render Template (template picker incl. the template library, template parameters as fields, Smart Resize, MP4, render jobs with wait), Render get/get many (the render log), Render Job get/wait, Template get/get many/generate with AI, Image remove background and Audio transcribe (from a URL or a binary file), Social Account get many, Social Post create/get/get many/cancel/retry, Social Analytics Report overview/daily/insights, Workflow get/get many/run (with wait), Workflow Run get/get many/cancel.
- JamFrame Trigger: render, social post, template and workflow run events through webhook subscriptions, with signature verification.
- JamFrame API credentials: API key and base URL.
- Node and credential names are `jamFrame`, `jamFrameTrigger` and `jamFrameApi` (n8n's linter wants node files named after the node's `name`).
