# List the recipes
default:
    @just --list

# Install the linters
install:
    pnpm install --frozen-lockfile

# Lint the CSS and JSON (biome) and the HTML (html-validate)
lint: install
    pnpm exec biome ci --error-on-warnings .
    pnpm exec html-validate site

# Format the CSS and JSON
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
