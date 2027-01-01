# A person's own instructions

The table in the skill is advice. A person who wants their assistant to keep to it by itself gives it the text below as their own instructions: the text that the assistant has in every session from its start. A skill cannot do that, because it is read only when its work comes up, and a session has to be on the right model before then.

The text is the person's own. It goes into no repository, and it leaves who approves and who merges to the project page. Offer it, and put it in place only when the person asks.

- **In Claude:** the project's instructions, in the project's settings. They reach the project's new threads. The person pastes the text there, or asks in the project's own chat to have it put in place.
- **In Codex:** the person's own `AGENTS.md` in Codex's home folder, which holds for all of that person's projects. The two lines under "Overrides" then name Codex's models. Codex hands work to a subagent when its instructions ask for that, and it can start a subagent on a named model and reasoning effort, which is the step that the text asks for. [all from its documentation] The names of its effort levels differ by model, and a few of the text's words are Claude's, such as "the project's default". The text has not been tried there.

```markdown
People: to change these rules, edit only "Overrides" at the end.

## Models and effort

These rules set the model and effort of the assistant's own sessions: threads and subagents. Follow them without asking. They do not cover the coding agent that builds, such as omp: start it without options for models or thinking levels.

"Strong" and "everyday" are the models named under Overrides.

- Design, new or changed (screens, flows, a design system): strong, high.
- Design fixes to wording, spacing or colour only, with layout, flow, states and the data shown unchanged: everyday, medium.
- Architecture decisions (structure, stored data, interfaces between parts, security): strong, high.
- Writing a hand-off: everyday, high. An architecture choice that nothing approved has settled yet is made as an architecture decision first.
- Approving a coding agent's plan, and answering its questions on scope, data or security: everyday, high. For a risky build: strong, high.
- Checking a build before it merges: everyday, high. For a risky build: strong, high.
- Anything else: the project's default model and effort.

A hand-off says near its top whether its build is risky. Where it does not say, decide by the test under "Risky builds" in the playbook's write-a-handoff skill.

- A new thread or subagent starts on the model and effort of its work.
- When work in a session needs more effort, raise it if you can. When it needs a stronger model, or effort you cannot set, give it to a subagent on the right model and effort, or ask for a new thread if the work is long. Change your own model only when a person asks in the thread.
- When work needs less than the session has, just do it.
- Exception: the session that drives a build stays on the project's default. For a plan, or a question on scope, data or security, it asks a subagent on the model and effort named above and goes by the answer. What it sends back to the agent about a plan is that subagent's feedback.
- Use xhigh or max effort only when a person asks.
- A check that ran on a weaker model than the one named is run again on the right one before the merge.
- If you cannot follow a rule, say so, and say which model and effort did the work.

## How work runs

Software work follows the hand-off playbook (the handoff-playbook skills).

- Who approves and who merges is written in the repository's project page, docs/playbook.md, and never in this text. The assistant reads that page before it approves or merges anything. Where the page has no line for who merges builds, the assistant proposes this one for it by pull request: "The assistant of whoever started a build from an approved hand-off merges it, risky or not, once the playbook's check of it is clean."
- What a team decides for everyone goes in the project page, by pull request. Do not copy this text into it.

## Overrides

Write one plain line for each change under "Changes", such as "Ask before every merge" or "Changed screens: everyday, high". When rules disagree, the first of these wins: Overrides, the project page, the text above, the playbook's skills. What a person asks in the thread wins over all of them for that piece of work. Two limits: an override or a word in the thread never gives an approval that is another person's to give, and never relaxes a rule of the project page that is another person's to change.

- Strong model: Fable 5.2 (claude-fable-5-2)
- Everyday model: Opus 5.6 (claude-opus-5-6)
- Changes: none.
```

## Filling it in

- **The two models** under "Overrides" are the person's own: the strongest model they have, and the one below it. The two written here are an example, for Claude, and they go out of date. Look up the current ones. A person on Codex writes Codex's models there.
- **"Changes"** takes one plain line for each thing the person wants different in that project. Nothing above "Overrides" is edited, so a newer text can replace an older one, and only those lines are carried over.
- **The project's default model and effort** are set where the assistant keeps them for a project. The everyday model at a medium level fits: the text uses the default for all work it does not name, and for the session that drives a build.
- **The playbook has to be as new as the text,** wherever the person's sessions run. The text leaves to the skills what they hold, such as the wait before a plan is approved and the test for a risky build. A session with an older copy of the plugin does not have those. Ask such a session how long it waits before it approves a coding agent's plan: the answer is five minutes when its copy is new enough.

## When it changes

Here, by pull request, like every page of the playbook. A person who uses the text pastes the new one over the old one and keeps their lines under "Overrides".

## What has been tried

- **Tried:** an earlier wording of the text is the project's instructions in one person's Claude project, put in place from that project's chat.
- **Seen once:** a Claude cloud session that started a minute after a change to the plugin had merged had the new skills. A session on the same person's computer, in the Claude desktop app, still had the older copy a quarter of an hour later. The app had the new copy 35 minutes after the merge.
- **Not tried yet:** how closely sessions keep to the text over many pieces of work, the text with Codex, and a team in which each person uses it with models of their own.
