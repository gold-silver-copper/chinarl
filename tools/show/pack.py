"""Lay four builds side by side under numbers, in an order nobody is told.

    python3 tools/show/pack.py OUT KEY REF REF REF REF

OUT gets index.html and the folders 1 to 4. KEY, which must lie outside OUT,
says which is which.
"""
import io
import json
import pathlib
import secrets
import shutil
import subprocess
import sys
import tarfile

out, key, *refs = sys.argv[1:]
out, key = pathlib.Path(out).resolve(), pathlib.Path(key).resolve()
if len(refs) != 4:
    sys.exit("four refs, please")
if out in key.parents:
    sys.exit("the key would be given away with the worlds")
if out.exists():
    sys.exit(f"{out} is there already")


def git(*args):
    return subprocess.run(["git", *args], check=True, capture_output=True).stdout


commits = [git("rev-parse", f"{ref}^{{commit}}").decode().strip() for ref in refs]
order = list(zip(refs, commits))
secrets.SystemRandom().shuffle(order)
for n, (_, commit) in enumerate(order, 1):
    names = git("ls-tree", "--name-only", commit).decode().split()
    page = [f for f in names if f == "index.html" or f == "fonts" or f.endswith((".js", ".css"))]
    with tarfile.open(fileobj=io.BytesIO(git("archive", commit, *page))) as tar:
        tar.extractall(out / str(n), filter="data")
shutil.copy(pathlib.Path(__file__).with_name("index.html"), out)
key.write_text(json.dumps({n: {"ref": r, "commit": c} for n, (r, c) in enumerate(order, 1)}, indent=1))
