# Contributing

🎉 Thank you for wishing to collaborate to the wretch library!

**Ideas, feedback and help are more than welcome.**

## Before opening a pull request

I maintain wretch in my free time, which is scarce. Every issue and pull request takes some of it, so please make it count.

Wretch is also small on purpose: every byte counts, and not every edge case deserves a fix.

**A good bug fix:**

- solves a problem you actually ran into, with a realistic example
- is as small as possible, and includes a test that fails without it
- does one thing only

**Will most likely be closed:**

- theoretical edge cases, or bugs found only by scanning the code
- misuse of the library, or behaviour that is already documented
- anything with a simple workaround in user code

For anything bigger than a small fix, please open an issue and wait for an answer first.

### Use of LLMs

You can use an LLM, but you are responsible for what you submit. You must understand the change, have tested it, and be able to discuss it yourself.

Mass-submitting generated issues or pull requests wastes my free time. They will be closed without review, and **repeat offenders will be banned**.

## How to

### 1 - Clone the project

```bash
git clone https://github.com/elbywan/wretch
cd wretch
```

### 2 - Setup toolchain

This project uses [proto](https://moonrepo.dev/proto) to manage tool versions (Node.js, npm, Deno, Bun). Install proto:

```bash
# macOS/Linux
curl -fsSL https://moonrepo.dev/install/proto.sh | bash

# Windows
irm https://moonrepo.dev/install/proto.ps1 | iex
```

Then install the required tools:

```bash
proto use
```

### 3 - Install dependencies

```bash
npm install
```

### 4 - Change the code as you see fit

### 5 - Lint, Build and Test

```bash
npm start
# To run browser specs
npm run test:browser # same as the ci
npm run test:browser:watch # in watch mode
```

The code **must** pass the linter and specs.

If you add a new functionality, please write some tests!

If a linter rule which is not already set in the `.eslintrc.js` file is bothering you, feel free to propose a change.

### 6 - Commit & Pull request

If the modification is related to an existing issue, please mention the number in the commit message. (for instance: `closes #10`)

Also in order to generate a nice changelog file, please begin your commit message with an emoji corresponding to the change:

- :fire: `:fire:` -> breaking change
- :bug: `:bug:` -> bug fix
- :factory: `:factory:` -> new feature
- :art: `:art:` -> code improvement
- :checkered_flag: `:checkered_flag:` -> performance update
- :white_check_mark: `:white_check_mark:` -> test improvement
- :memo: `:memo:` -> documentation update
- :arrow_up: `:arrow_up:` -> package update

Furthermore, starting the actual message content with an upper case and using the present tense and imperative mood would be great.

And last but not least, always rebase your branch on top of `origin/dev`, and open your pull request against the `dev` branch!
