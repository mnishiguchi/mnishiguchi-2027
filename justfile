[private]
default:
    @just --list --unsorted

# Install Hugo, Node.js and browser test dependencies
setup:
    mise install hugo-extended node
    mise exec -- npm ci
    mise exec -- node tools/browser.cjs

# Preview the site locally
dev:
    mise exec -- hugo server --renderToMemory --baseURL http://localhost:1313/

# Build the production site in public/
build:
    mise exec -- hugo --panicOnWarning --minify --baseURL https://www.mnishiguchi.com/

# Run the local browser test
test:
    mise exec -- npm run test:e2e

# Build, check the homepage and CSS and run the browser test
check: build
    mise exec -- node tools/verify.mjs
    just test

# Check the live portfolio and the bare domain redirect
verify:
    mise exec -- node tools/verify.mjs --live

# Remove generated site files and test reports
clean:
    rm -rf -- public resources/_gen playwright-report test-results
