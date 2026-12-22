# html-validate needs Node 22 or later (package.json "engines"). When the first node
# on PATH is older (an nvm default, say), use Homebrew's node instead.
export PATH := if `node -p "+process.versions.node.split('.')[0] >= 22" 2>/dev/null || echo false` == "true" { env_var("PATH") } else { "/opt/homebrew/bin:" + env_var("PATH") }

# List the recipes
default:
    @just --list

# Install the linters
install:
    pnpm install --frozen-lockfile

# Lint the CSS, JSON and JavaScript (biome) and the HTML (html-validate), and run the tests
lint: install test
    pnpm exec biome ci --error-on-warnings .
    pnpm exec html-validate site

# Test the Copy buttons, the metadata, the 404 page, the contrast of the colours, the font and the weight of the pictures
test:
    node --test

# Format the CSS, JSON and JavaScript
fmt: install
    pnpm exec biome format --write .

# Check the links between the pages; skipped when lychee is not installed
links:
    #!/usr/bin/env sh
    if command -v lychee >/dev/null 2>&1; then
        lychee --offline --no-progress --include-fragments site
    else
        echo "lychee is not installed: skipping the link check (brew install lychee)"
    fi

# Check every link, the external ones too
links-online:
    lychee --no-progress --include-fragments site

# Serve the site on http://localhost:8000
serve:
    python3 -m http.server --directory site 8000

# Run every check CI runs
ci: lint links
