#!/usr/bin/env bash
# Build dist/Tractorbeam, the Vale package npm publishes: this config and vocabulary plus
# every style it enables. Google's, ai-tells', Microsoft's, and Red Hat's styles are
# fetched at pinned releases, and GitLab's gitlab_base style and the Mintlify and Red
# Hat word lists at pinned commits. A project's `vale sync` then installs them from the
# npm package without fetching anything.
set -euo pipefail

GITLAB_SHA=60211423df71189501c30d85671d3f794af2bfaa
MINTLIFY_SHA=d216a1658361a64650da085b0af067af25bb7e0b
REDHAT_SHA=7cfb4abccd7893c96b8d9e14fe569b25d29ac78f
GOOGLE_VERSION=v0.7.1
AI_TELLS_VERSION=v1.37.0
MICROSOFT_VERSION=v0.15.1
REDHAT_VERSION=v680

root="$(cd "$(dirname "$0")/.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
pkg="$work/Tractorbeam"
mkdir -p "$pkg/styles"

cp "$root/.vale.ini" "$pkg/.vale.ini"
cp -R "$root/styles/." "$pkg/styles/"

curl -fsSL "https://gitlab.com/gitlab-org/gitlab/-/archive/$GITLAB_SHA/gitlab-$GITLAB_SHA.tar.gz?path=doc/.vale/gitlab_base" |
  tar -xz -C "$work"
mv "$work/gitlab-$GITLAB_SHA-doc-.vale-gitlab_base/doc/.vale/gitlab_base" "$pkg/styles/gitlab_base"
cat >"$pkg/styles/gitlab_base/NOTICE.md" <<EOF
From GitLab (https://gitlab.com/gitlab-org/gitlab/-/tree/$GITLAB_SHA/doc/.vale/gitlab_base),
licensed under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
EOF

# The published styles, each with its MIT license noted beside it. A release zip
# holds either the style's directory or, as ai-tells' do, a Vale package whose
# `styles` directory adds the style and its scripts and templates under `config`.
style() {
  local name=$1 repo=$2 version=$3
  curl -fsSL "https://github.com/$repo/releases/download/$version/$name.zip" -o "$work/$name.zip"
  unzip -q "$work/$name.zip" -d "$work/zip"
  if [ -d "$work/zip/$name/styles" ]; then
    cp -R "$work/zip/$name/styles/." "$pkg/styles/"
  else
    mv "$work/zip/$name" "$pkg/styles/$name"
  fi
  rm -rf "$work/zip"
  cat >"$pkg/styles/$name/NOTICE.md" <<NOTICE
From $repo $version (https://github.com/$repo/releases/tag/$version),
licensed under the MIT License (https://github.com/$repo/blob/$version/LICENSE).
NOTICE
}
style Google vale-cli/Google "$GOOGLE_VERSION"
style ai-tells tbhb/vale-ai-tells "$AI_TELLS_VERSION"
style ai-tells-experimental tbhb/vale-ai-tells "$AI_TELLS_VERSION"
style Microsoft vale-cli/Microsoft "$MICROSOFT_VERSION"
style RedHat redhat-documentation/vale-at-red-hat "$REDHAT_VERSION"

# Word lists for Tractorbeam.Spelling: Mintlify's vocabulary and Red Hat's
# dictionary word list (MIT).
curl -fsSL "https://raw.githubusercontent.com/mintlify/docs/$MINTLIFY_SHA/.vale/styles/config/vocabularies/Mintlify/accept.txt" \
  -o "$pkg/styles/Tractorbeam/wordlist-mintlify.txt"
curl -fsSL "https://raw.githubusercontent.com/redhat-documentation/vale-at-red-hat/$REDHAT_SHA/.vale/styles/RedHat/dictionaries/wordlist.txt" \
  -o "$pkg/styles/Tractorbeam/wordlist-redhat.txt"
cat >"$pkg/styles/Tractorbeam/NOTICE.md" <<EOF
wordlist-mintlify.txt is Mintlify's Vale vocabulary
(https://github.com/mintlify/docs/blob/$MINTLIFY_SHA/.vale/styles/config/vocabularies/Mintlify/accept.txt), MIT.
wordlist-redhat.txt is Red Hat's Vale dictionary word list
(https://github.com/redhat-documentation/vale-at-red-hat/blob/$REDHAT_SHA/.vale/styles/RedHat/dictionaries/wordlist.txt), MIT.
EOF

rm -rf "$root/dist"
mkdir -p "$root/dist"
mv "$pkg" "$root/dist/Tractorbeam"
echo "$root/dist/Tractorbeam"
