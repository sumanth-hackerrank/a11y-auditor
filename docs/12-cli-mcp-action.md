# Command line tool, MCP server, and GitHub Action

The auditor has three front doors. All three run the same scripts, so a result is the same whichever door you use.

| Door | For | Start it with |
| --- | --- | --- |
| Command line tool | people, scripts, local runs | `npx deque-a11y-auditor discover --url https://example.com` |
| MCP server | AI assistants such as Claude Code, Claude Desktop, Cursor, and Codex | `npx deque-a11y-auditor mcp` |
| GitHub Action | CI in any repository, on Linux, macOS (VoiceOver), and Windows (NVDA) | `uses: sumanthtps/deque-a11y-auditor@main` |

Verdicts always come from the scripted checks. An assistant using the MCP server only starts runs and reads the results; it does not decide pass or fail.

## Command line tool

The package is not on the npm registry yet, so `npx` installs it from GitHub:

```bash
npx --yes github:sumanthtps/deque-a11y-auditor doctor
npx --yes github:sumanthtps/deque-a11y-auditor discover --url https://example.com
```

From a clone, after `npm ci` and `npx playwright install chromium`, use `node src/cli.mjs` the same way, or `npm link` once to get the `deque-a11y-auditor` and `a11y-auditor` commands.

| Command | What it does |
| --- | --- |
| `discover` | Scan one page: axe-core rules, keyboard and focus checks, speech rules |
| `audit` | Run one test case with VoiceOver, NVDA, the virtual reader, or browser only |
| `suite` | Run every case in a suite file and merge the reports |
| `auto` | Crawl a site and scan each page it finds |
| `reading-order` | Read a page start to end with VoiceOver or NVDA |
| `selftest` | Scan the practice site, where every page has a planted bug |
| `report`, `plan`, `auth`, `aria-at`, `ai-review`, `vision` | As in the other guides |
| `mcp` | Start the MCP server |
| `doctor` | Check Node, the browser, the screen reader, and the AI settings |

Each command takes the options its guide describes. The exit code is 0 when nothing failed, 1 when the run found failures, and 2 when it could not finish.

### Putting it on npm

Publishing needs an npm account, so it is a step for the repository owner:

1. Remove `"private": true` from `package.json`, and pick a version.
2. Run `npm login`, then `npm publish --access public`.
3. After that, `npx deque-a11y-auditor ...` works without `github:`.

## MCP server

The server talks over standard input and output. It offers seven tools:

| Tool | What it does |
| --- | --- |
| `audit_page` | Scan one page (as `discover`) and return counts, top findings, and the report path |
| `run_test_case` | Run a case file with `browser-only`, `virtual`, `voiceover` (macOS), or `nvda` (Windows) |
| `reading_order` | Read a page with VoiceOver or NVDA and check the order |
| `list_findings` | List the findings in a saved report, filtered by result |
| `explain_rule` | Explain a rule id: the Deque checkpoint, how to fix it, and how to check the fix by hand |
| `list_runs` | List the runs the server saved |
| `selftest` | Run the practice site and report how many planted bugs were caught |

### Add it to an assistant

Claude Code:

```bash
claude mcp add a11y-auditor -- npx --yes github:sumanthtps/deque-a11y-auditor mcp
```

Claude Desktop, Cursor, and most other assistants take a JSON entry like this one:

```json
{
  "mcpServers": {
    "a11y-auditor": {
      "command": "npx",
      "args": ["--yes", "github:sumanthtps/deque-a11y-auditor", "mcp"]
    }
  }
}
```

Codex, in `~/.codex/config.toml`:

```toml
[mcp_servers.a11y-auditor]
command = "npx"
args = ["--yes", "github:sumanthtps/deque-a11y-auditor", "mcp"]
```

Installing from GitHub on every start is slow. With a clone, point the assistant at `node` and the full path of `src/cli.mjs` with the argument `mcp` instead. Desktop apps often start servers from the root folder, so add `"env": { "A11Y_MCP_WORKSPACE": "/path/to/your/project" }` to the entry when you want `run_test_case` to read your case files.

### Settings

| Variable | Default | Meaning |
| --- | --- | --- |
| `A11Y_MCP_WORKSPACE` | the folder the server starts in | The project folder that case files are read from. A server started from the root or home folder, as some desktop apps do, gets none unless you set this, and then reads no case files |
| `A11Y_MCP_RESULTS` | `results/mcp` in the project folder, or the system temp folder when there is none | Where each run's reports are saved, one folder per run |
| `A11Y_MCP_TIMEOUT_MS` | `900000` (15 minutes) | Longest a single run may take |
| `A11Y_MCP_ALLOW_LOCAL` | off | Set to `1` to audit localhost and private network addresses |

The AI settings in the [accuracy and AI guide](11-accuracy-and-ai.md) apply too.

### Safety

- Runs happen one at a time, so two screen readers never talk over each other.
- Only `http` and `https` pages are audited. Local and private addresses, including their disguised forms such as `[::ffff:127.0.0.1]` and cloud metadata names ending in `.internal`, are refused unless `A11Y_MCP_ALLOW_LOCAL=1`, because an assistant can be steered by what it reads on a page. A public name that points to a private address is not caught, so keep the server off machines that can reach sensitive internal sites, or leave `A11Y_MCP_ALLOW_LOCAL` off and audit only public pages.
- `list_findings` and `run_test_case` only read files inside the results folder or the project folder, after following links.
- A run that goes past `A11Y_MCP_TIMEOUT_MS`, or that the assistant cancels, is stopped with everything it started; on Windows that uses `taskkill`. Assistants that ask for progress get an update every 20 seconds.
- A VoiceOver or NVDA run takes over the computer's speech and keyboard while it runs. Set the reader up once first: on Windows, `npx --package @guidepup/setup guidepup setup` and `npx --package @guidepup/setup guidepup install nvda` (the `--package` part lets these run outside a clone of this repository); on macOS, the VoiceOver Utility setting and the permission prompt in [step 1](01-setup.md#macos-voiceover). The Action does this for you on GitHub's runners.

## GitHub Action

Add a workflow to any repository:

```yaml
name: Accessibility
on: [pull_request]
jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: sumanthtps/deque-a11y-auditor@main
        with:
          command: discover
          url: https://staging.example.com
```

With the screen readers, run one job per system:

```yaml
jobs:
  screen-readers:
    strategy:
      fail-fast: false
      matrix:
        os: [macos-15, windows-2025]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: sumanthtps/deque-a11y-auditor@main
        with:
          command: audit
          case: cases/checkout.json
          reader: native
          artifact-name: a11y-${{ matrix.os }}
```

### Inputs

| Input | Default | Meaning |
| --- | --- | --- |
| `command` | `discover` | `discover`, `audit`, `suite`, `auto`, `reading-order`, or `selftest` |
| `url` | | The page; needed for `discover`, `auto`, and `reading-order` |
| `case` | | A case file, for `audit` |
| `config` | | A suite file, for `suite` |
| `reader` | `browser-only` | `browser-only`, `virtual`, or `native` (VoiceOver on macOS, NVDA on Windows) |
| `output` | `a11y-results` | Folder for the reports |
| `video` | `failures` | `off`, `failures`, or `all` |
| `args` | | More options for the command, separated by spaces |
| `fail-on-findings` | `true` | `false` reports failures without failing the step |
| `upload` | `true` | Upload the reports as an artifact |
| `artifact-name` | `a11y-report` | Give each matrix job its own name |
| `node-version` | `24` | Node.js version |

### Outputs

| Output | Meaning |
| --- | --- |
| `result` | `pass`, `fail` (findings), or `error` (could not finish) |
| `exit-code` | 0, 1, or 2 |
| `report` | Path of the HTML report |

A run that cannot finish always fails the step, whatever `fail-on-findings` says.

To pin a version, the repository owner can tag a release, for example `v1`, and workflows can then use `@v1` instead of `@main`.

## How these are tested

The `CLI, MCP server and Action` workflow runs on Linux, macOS, and Windows on every pull request:

- The command line tool, including a package installed the way `npx` installs it.
- The MCP server over standard input and output, as an assistant uses it: it audits a page with a planted bug, reads the findings and the suggested fix, and runs a test case that must pass and one that must fail.
- The MCP server and the Action with VoiceOver on macOS and NVDA on Windows.
- The Action itself, with `uses: ./`: the self-test, a page scan that must find the planted bug, and a test case that must pass.
