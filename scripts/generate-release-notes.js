const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8')
);
const version = process.env.RELEASE_VERSION || packageJson.version;
const outputDirectory = path.join(__dirname, '..', 'release-notes');
const outputPath = path.join(outputDirectory, `v${version}.md`);

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

const currentTag = `v${version}`;
const previousTag = git(['tag', '--list', 'v*', '--sort=-version:refname'])
  .split('\n')
  .find((tag) => tag && tag !== currentTag);
const range = previousTag ? `${previousTag}..HEAD` : 'HEAD';
const commits = git(['log', range, '--pretty=format:- %s (%h)']).split('\n').filter(Boolean);
const commitList = commits.length > 0 ? commits.join('\n') : '- Maintenance release';
const sha = process.env.GITHUB_SHA || git(['rev-parse', '--short', 'HEAD']);

const websiteUrl = 'https://eshaanvivek-crypto.github.io/SlowRoads/';
const highlightsByVersion = {
  '2.5.5': [
    'Replace the 3D car with a rear-view 2D Tesla illustration in the 3D driving scene.',
    'Keep the camera in the rear-view orbit and remove the blue underglow.'
  ],
  '2.5.6': [
    'Fix the Tesla rear-view artwork texture so it renders in both 3D views.'
  ],
  '2.5.7': [
    'Restore the red Tesla Model X 3D model in both vehicle views.'
  ],
  '2.5.8': [
    'Remove overlapping placeholder-car parts around the Tesla Model X.'
  ],
  '2.5.9': [
    'Keep placeholder cabin geometry hidden when the Tesla Model X GLB is active.',
    'Add a clearly labeled custom paint color picker.'
  ],
  '2.6.0': [
    'Remove truck and motorcycle options, leaving the Tesla Model X as the only vehicle.',
    'Add a front/rear 3D camera toggle and full camera orbit.',
    'Show an animated rainbow driving lane while FSD is active.'
  ],
  '2.6.1': [
    'Orbit the road-view camera with a mouse or touch drag.',
    'Add a readable SCIADEV license plate to the Tesla Model X.'
  ],
  '2.6.2': [
    'Change the Model X plate text to ItsEv.',
    'Make the plate smaller, black with gold lettering, and styled to blend into the bumper.'
  ],
  '2.6.3': [
    'Set the front Tesla plate to ItsEv and the rear plate to SCIADEV.'
  ]
};
const highlights = highlightsByVersion[version];
const highlightSection = highlights ? `## Highlights\n\n${highlights.map((item) => `- ${item}`).join('\n')}\n\n` : '';
const notes = `# Slow Roads v${version}\n\nAutomated release for commit ${sha}.\n\n${highlightSection}## Website\n\nPlay Slow Roads in your browser: ${websiteUrl}\n\n## Changes\n\n${commitList}\n`;
fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(outputPath, notes);
console.log(`Generated ${outputPath}`);
