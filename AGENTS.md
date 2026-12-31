# companygpt-tutorial-agents: agent instructions

Public repo with the agents used in the companyGPT docs videos and tutorials. The video pipeline in innFactory-AI/docs reads them from `main` before each recording, and customers sync them with companyADMIN Library Sync. General-purpose content belongs in [companygpt-library](https://github.com/innFactory-AI/companygpt-library).

- One file per agent and language: `agents/<de|en>-<slug>.md`, always both languages with the same `<slug>`, tools and settings. `id` is `agent_<locale>_<slug>` with underscores. It is the identity in Library Sync: never change it.
- Only invented content. Names start with `Muster: ` (DE) or `Sample: ` (EN). No customer, tenant or real person names, no internal servers or collections, no avatar. Placeholders look like `{{COLLECTION}}`.
- Don't write files by hand: build the agent in the test account, then export it from a docs checkout: `npm run videos -- export-agent --name "Muster: …" --to <this repo>/agents/de-<slug>.md`. Read the file before you commit it.
- Add the agent to both tables in `README.md` and link it from the docs tutorial.
- Run `npm ci && npm run validate`. Conventional commits, feature branches and PRs; never push to `main`.
