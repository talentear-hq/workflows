const preset = "conventionalcommits";

export default {
	branches: ["main"],
	tagFormat: "v${version}",
	plugins: [
		["@semantic-release/commit-analyzer", { preset }],
		["@semantic-release/release-notes-generator", { preset }],
		["@semantic-release/changelog", { changelogTitle: "# Changelog" }],
		[
			"@semantic-release/git",
			{
				assets: ["CHANGELOG.md"],
				message: "chore(release): ${nextRelease.version} [skip ci]",
			},
		],
		[
			"@semantic-release/github",
			{
				successCommentCondition: false,
				failCommentCondition: false,
				releasedLabels: false,
			},
		],
	],
};
