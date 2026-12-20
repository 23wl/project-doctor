# project-doctor

Scans a project and reports health problems in plain English, with one-step fixes.

## Install

```bash
npm install -g git+https://github.com/23wl/project-doctor.git
# or
npx github:23wl/project-doctor
```

Or clone and link:
```bash
git clone https://github.com/23wl/project-doctor.git && cd project-doctor && npm link
```

## Usage

```bash
project-doctor
project-doctor --cwd /path/to/project
```

Checks: package.json, scripts, README, .gitignore, .env vs .env.example, lockfile, node_modules, entry file, large files.

## License

MIT
