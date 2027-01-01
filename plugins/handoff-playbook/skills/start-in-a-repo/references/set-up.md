# A repository with nothing set up

The playbook works from the first day in any repository. Do not set everything up first. The set-up is one small pull request that changes only documents, and each further part comes when the work first needs it.

## 1. Read what is there

`README`, `AGENTS.md` or `CLAUDE.md`, the documents folder, the checks that run on a pull request, `.gitignore`, and the tools that read the whole tree, such as a code indexer. Note which of those tools are committed with the project and which only some teammates have. On the host: how pull requests merge, who merges them, and which labels exist. Say what you could not read.

If the project already has pages of its own for some of this, under other names, do not move or rename them. Name them in the project page.

## 2. Ask who decides

One question to the person, with what you found as the proposal. It covers every row of the project page's table:

- who approves a design, and who decides on architecture;
- who approves a hand-off and answers its open choices;
- who approves a build plan, and for which work a plan comes first;
- who checks a build against its hand-off, and who merges it;
- who releases;
- who approves a change to the project page.

In a small team these are often one person. Also ask where worktrees go, with a recommendation from [worktrees.md](worktrees.md).

Leave out what nobody can answer yet, and open one issue labelled `question` for it, assigned to whoever can.

## 3. The set-up pull request

One pull request, documents only:

- **`docs/playbook.md`**, the project page, from [project-page.md](project-page.md).
- **`docs/handoffs/README.md`**, the hand-offs page, if the project will write hand-offs. Its template is in the `write-a-handoff` skill, under `references/handoffs-page.md`. It has to be on the default branch before the first hand-off, because every hand-off links it.
- **A pointer for agents without this plugin.** Use `AGENTS.md` if the repository has one, `CLAUDE.md` if it has only that, and a new `AGENTS.md` if it has neither. Add what is missing of these, and nothing more, and keep the last section last:

  ```markdown
  - How this project works, and who decides what: `docs/playbook.md`.
  - Building from a hand-off: `docs/handoffs/README.md`. When you are given a path in that folder, start there, and read what the hand-off lists.

  ## Checks

  Run these before you open a pull request, and give their result in it:

  <the commands>

  ## The project page

  This is `docs/playbook.md`, loaded here by agents that can. Its links start from `docs/`.

  @docs/playbook.md
  ```

  The last section puts the project page into the session of every agent that loads a page named this way: a path after an at sign, alone on its line, with no backticks or brackets around it. Each teammate's agents then know who decides, whatever their own instructions say. Claude loads this file and the page at the latest with the first file it opens in the repository, and omp when a session starts. omp puts the page's text in place of the line, so the section stands last, and the line before it names the file. Codex's documentation names no such line: there the first line of the block leads to the page. Name no other page this way, because each one fills every session. Where the repository has both files, Claude reads only `CLAUDE.md`: give that one a line that holds only `@AGENTS.md`.

- **The worktree folder in `.gitignore`,** if worktrees are to live inside the repository, and the folder of a code index that some teammates use.

On the host, add the labels `design`, `handoff`, `question` and `queue` if they are missing.

Design in the repository is not part of this. When design is to live there, `design-in-repo` sets up `design/` in a pull request of its own.

## 4. Who merges it

Whoever merges pull requests in this repository today. The page is a proposal until then.

A project page names people, so each person it names should see it. Where the first page rests on one person's account of who decides, say so in the page in one line, such as "As told by <name> on <date>, not yet confirmed by <names>", and take the line out when they have confirmed.

## 5. The person's own instructions

The set-up above is for the repository, and it holds for everyone. What only a person's own assistant needs is not part of it: which model and effort it uses for which work. The `agent-setup` skill has a text for that, for the person's own instructions. Offer it once. It goes into no repository, and it leaves who approves and who merges to the project page.
