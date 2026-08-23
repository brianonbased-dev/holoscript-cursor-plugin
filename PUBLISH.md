# Publish packet — Joseph only needs the last click

The plugin files are already built. Agents cannot finish the public listing
because (1) GitHub login on this machine is expired, and (2) Cursor's official
marketplace form is a legal agreement.

## Status

- Packaged: yes
- Tested locally: copy into `~/.cursor/plugins/local` then reload Cursor
- Public GitHub repo: blocked until `gh auth login`
- [cursor.directory](https://cursor.directory/plugins/new): needs that GitHub URL
- [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish): you click this

## 1. Refresh GitHub (one browser login)

In a terminal:

```text
gh auth login -h github.com
```

Use the HoloScript product account if you have one. Do not name the publisher
"Joseph" or old personal GitHub brands. Listing author is **HoloScript**.

Then tell an agent: "push the cursor plugin repo". They will create
`holoscript-cursor-plugin` as a **public** repository and push `main`.

## 2. Community listing (no legal click)

After the GitHub URL exists:

1. Open https://cursor.directory/plugins/new
2. Paste the repository URL
3. Confirm the auto-detected plugins (`holoscript`, `holoabsorb`)

## 3. Official Cursor Marketplace (legal click — you)

1. Open https://cursor.com/marketplace/publish
2. Publisher: **HoloScript** (company / product, not your personal name)
3. Repository URL: the public GitHub URL from step 1
4. Read [Publisher Terms](https://cursor.com/marketplace-publisher-terms)
5. Click **Submit Application** only if you accept those terms

### Terms that matter in plain language

- The plugin install must stay **free**
- The repo must stay **open source** with a permissive license (this one is MIT)
- You are on the hook for support and for what the plugin does
- Cursor reviews every listing and every later update by hand
- They can reject with no reason and no promised wait time
- Do not use the names "Cursor AI" or "Cursor Code" in our copy (say **Cursor**)

### Copy for the form (if it asks)

**Display name:** HoloScript

**Tagline:** Write, check, and compile HoloScript from Cursor.

**Description:**

HoloScript is a language for spatial and simulation work. This plugin
connects Cursor to the hosted HoloScript MCP so the agent can author
`.holo` files, validate them, generate scenes from a description, and
compile to live export targets. A second plugin in the same repo,
HoloAbsorb, runs on the user's computer so it can scan the open
workspace and answer questions with citations. Railway Absorb cannot
see a laptop disk; that is why Absorb is local.

The plugins are free. Hosted HoloScript MCP calls need an API key you
set in Cursor → Plugins → Configure. No keys are stored in the repository.

**Homepage:** https://holoscript.net

**Logo:** `plugins/holoscript/assets/logo.svg` in this repo

**License:** MIT

## 4. After submit

Nothing else is required from you. Review is manual. If they stall, the
community listing on cursor.directory is still useful, and Teams users can
import this repo as a private team marketplace without Cursor's public review.
