# Submission

## What did you investigate first, and why?
I investigated the CLI and MCP entry points first because the description of the repository mentioned that there were two interfaces provided by the tool, but their implementation did not seem to fully correspond to their description. Specifically, the tool schema for MCP contained the repo_path field, while the tool read the input.repoPath, because of that, the MCP path would either not work or have some unexpected effects. The reason for investigating the CLI parser was that it seemed more flexible in the documentation than in reality. I also noticed that the example provided in documentation of the CLI with the use of npm run was behaving in an unexpected manner, which could mean that the actual argument handling might not be aligned with the documentation.

## What did you choose to implement or fix?
I chose to implement three fixes to increase accuracy, stability, and consistent user experience. First, the MCP adapter was modified to accept the repository path correctly, whether it is written in snake_case or camelCase notation. Second, the CLI parser was changed to handle both --flag value and --flag=value notations, multiple validation flags, and repository paths with spaces. Third, the validation process was improved to handle validation failures as structured failed results, which allows avoiding unexpected breaking of the whole review flow in case of validation failure. These issues were selected due to their direct relevance to the tool’s contract and user interaction.

## What did you intentionally not do?
I intentionally did not try to redesign the entire tool or add a large number of new features. I focused on making existing interfaces more reliable, consistent, and easier to reason rather than introducing broader architectural changes.

## Interface decision

- Decision: Hybrid, where the CLI acts as the main developer interface and MCP acts as the second integration interface for AI clients.
- Primary user and execution environment: Developers and AI assistants working in a development environment using a local repository on the user’s machine.
- Trust boundary and allowed capabilities: The tool will run on the local machine, scan the repository’s state, execute validation commands, and generate a local report file. Therefore, it can be seen as a trusted local automation tool and not a sandboxing system.
- Reliability, discoverability, latency/context, and output tradeoffs: The CLI will be the preferred choice for local use case scenarios, whereas the MCP will be useful for AI clients, although they need to be predictable.
- How supported interfaces remain consistent: Both the interfaces need to accept similar inputs and give a similar shape of the review report.
- Evidence that would change this decision: If the tool would mainly work in remote environments or through high levels of automation, or the MCP would be the main workflow, I would rethink this decision.

## How did you use an AI coding agent?
I used an AI coding agent to inspect the repository, propose fixes, add tests, and validate changes incrementally.

## Where did you check, correct, or reject an AI suggestion? (required)
I checked and corrected the suggestion to fix the MCP input handling by adding support for both repo_path, as specified in documentation, and repoPath as implemented, along with throwing a proper exception when the repository path is not provided. I also rejected the idea of making large architectural changes because the most valuable improvement in this assessment was to fix the existing issues in a minimal and test-backed way.

## Commands used to verify the result, with outcomes
- npm test → passed; 4 test files and 7 tests passed.
- npm run typecheck → passed with no TypeScript errors.

## A blocker you hit and how you approached it
One blocker was the inconsistencies between how the CLI/MCP interface was behaving compared to the usage in documentation. I tackled this problem by replicating the problem, creating some tests around the expected behavior, and then making some small changes to bring the implementation inline with the specification.

## Known limitations and the next three things you would do
The current implementation still has some limitations. Validation checks remains fairly basic, Git inspection is still quite limited in the types of repository states it handles, and the report format could be improved in structure and conciseness. The next three things I would do are:
1. Enhance error handling and reporting in validations.
2. Make Git inspection stronger for more repository states.
3. Implement end-to-end tests for the whole review process.

## Approximate focused-work time

- Start: 13:00PM 
- Finish: 14:30PM