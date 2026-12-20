import { runDoctor } from "./commands/doctor.js";
const HELP = `project-doctor - scan a project and report health problems in plain English

Usage:
  project-doctor [options]

Options:
  --cwd <dir>   project directory (default .)
  -h, --help    show help
  -v, --version show version
`;
function parseArgs(argv){const o={_:[]};for(let i=0;i<argv.length;i++){const a=argv[i];if(a==="-h"||a==="--help")o.help=true;else if(a==="-v"||a==="--version")o.version=true;else if(a==="--cwd")o.cwd=argv[++i];else o._.push(a);}return o;}
export async function main(argv){
  const o=parseArgs(argv);
  if(o.version){console.log("1.0.0");return;}
  if(o.help){console.log(HELP);return;}
  runDoctor(o);
}
