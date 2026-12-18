#!/usr/bin/env bash
set -euo pipefail

classify_error=$(mktemp)
trap 'rm -f "$classify_error"' EXIT

if gh api "orgs/${ORGANIZATION_NAME}/members/${ISSUE_AUTHOR}" --silent 2>"$classify_error"; then
	is_organization_member=true
else
	if grep -q "HTTP 404" "$classify_error"; then
		# Confirm Members access on a protected endpoint before treating a 404 as a non-member.
		gh api "orgs/${ORGANIZATION_NAME}/outside_collaborators?per_page=1" --silent
		is_organization_member=false
	else
		echo "Failed to classify issue author membership:" >&2
		cat "$classify_error" >&2

		exit 1
	fi
fi

echo "is_organization_member=$is_organization_member" >> "$GITHUB_OUTPUT"
