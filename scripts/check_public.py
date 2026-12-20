#!/usr/bin/env python3
"""Validate public repository hygiene and skill/agent frontmatter for marsai-workflow."""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SKIP_DIRS = {
    ".git",
    "node_modules",
    "dist",
    "__pycache__",
    ".venv",
    "venv",
    ".pytest_cache",
    ".ruff_cache",
    ".mypy_cache",
}

SKIP_FILES = {
    "scripts/check_public.py",
}

BINARY_EXTENSIONS = {
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".ico",
    ".pdf",
    ".woff",
    ".woff2",
    ".ttf",
    ".eot",
    ".zip",
    ".gz",
    ".tar",
    ".mp4",
    ".mov",
    ".webm",
    ".mp3",
    ".wav",
}

FORBIDDEN_PATTERNS = [
    "home-marsai",
    "v4-dev-workflow",
    "tools/home.mjs",
    "marsai-v4",
    "marsai-data",
    "v4mos",
    "mktlab",
    "mars-api",
    "mars-web",
    "mars-docs",
    "X-V4-Company-Ref",
    "PAY-96",
    "PAY-128",
    "PAY-131",
    "DEVEX-",
    "V4MOS-",
    "V4_HEADQUARTER_ID",
    "review-score/",
    "marsai-fluxo",
    "@v4-company/",
    "dev.mktlab.app",
    "mars.v4company.com",
    "backend-guide",
    "frontend-guide",
    "analytics-dashboard",
    "v4mos-min-tests",
    "using-mktlab-multi-zones",
    "Interno da V4",
    "Internal to V4",
    "login do GitHub que pertence",
    "GitHub login that belongs to V4",
    "Luis Pavão",
    "profile-v4",
    "template-v4",
]

COMPILED_FORBIDDEN = [
    (term, re.compile(re.escape(term), re.IGNORECASE))
    for term in FORBIDDEN_PATTERNS
]

FRONTMATTER_KEY_RE = re.compile(r"^([A-Za-z0-9_-]+)\s*:(.*)$")
KEBAB_CASE_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def parse_frontmatter(text: str) -> tuple[dict[str, str] | None, str | None]:
    """Parse minimal YAML frontmatter without third-party dependencies."""
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return None, "missing opening '---' frontmatter delimiter on line 1"

    end_idx = None
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            end_idx = i
            break
    if end_idx is None:
        return None, "missing closing '---' frontmatter delimiter"

    data: dict[str, str] = {}
    i = 1
    while i < end_idx:
        raw = lines[i]
        stripped = raw.strip()
        if not stripped or stripped.startswith("#"):
            i += 1
            continue

        match = FRONTMATTER_KEY_RE.match(raw)
        if not match:
            return None, f"invalid frontmatter syntax at line {i + 1}: {raw!r}"

        key = match.group(1)
        val = match.group(2).strip()

        if val in (">", "|", ">-", "|-"):
            block_lines: list[str] = []
            i += 1
            while i < end_idx and (
                lines[i].startswith(" ") or lines[i].startswith("\t") or not lines[i].strip()
            ):
                block_lines.append(lines[i].strip())
                i += 1
            data[key] = " ".join(part for part in block_lines if part).strip()
            continue

        if val == "":
            # Possibly a YAML list or nested block
            items: list[str] = []
            i += 1
            while i < end_idx and (
                lines[i].startswith(" ") or lines[i].startswith("\t") or lines[i].lstrip().startswith("-")
            ):
                items.append(lines[i].strip())
                i += 1
            data[key] = "\n".join(items).strip()
            continue

        # Collect indented continuation lines (e.g. wrapped YAML scalars)
        cont_lines = [val]
        i += 1
        while i < end_idx and (lines[i].startswith(" ") or lines[i].startswith("\t")):
            cont_lines.append(lines[i].strip())
            i += 1
        full_val = " ".join(part for part in cont_lines if part)

        # Check matching quotes if quoted
        if full_val.startswith('"'):
            if len(full_val) < 2 or not full_val.endswith('"'):
                return None, f"unclosed double quote in '{key}'"
            full_val = full_val[1:-1]
        elif full_val.startswith("'"):
            if len(full_val) < 2 or not full_val.endswith("'"):
                return None, f"unclosed single quote in '{key}'"
            full_val = full_val[1:-1]
        else:
            # Unquoted value containing ': ' breaks YAML parsers
            if ": " in full_val:
                return None, (
                    f"unquoted '{key}' contains ': '; wrap value in double quotes"
                )

        data[key] = full_val.strip()

    return data, None


def validate_skills(errors: list[str]) -> int:
    skills_dir = ROOT / "skills"
    if not skills_dir.is_dir():
        errors.append("skills/: directory not found")
        return 0

    checked = 0
    for entry in sorted(skills_dir.iterdir()):
        if entry.name.startswith(".") or not entry.is_dir():
            continue

        skill_md = entry / "SKILL.md"
        rel = skill_md.relative_to(ROOT).as_posix()
        if not skill_md.is_file():
            errors.append(f"{rel}: missing SKILL.md")
            continue

        checked += 1
        text = skill_md.read_text(encoding="utf-8")
        fm, err = parse_frontmatter(text)
        if err or fm is None:
            errors.append(f"{rel}: {err}")
            continue

        name = fm.get("name", "")
        description = fm.get("description", "")

        if not name:
            errors.append(f"{rel}: missing required frontmatter key 'name'")
        else:
            if ":" in name:
                errors.append(f"{rel}: skill name '{name}' must not contain ':'")
            if not KEBAB_CASE_RE.match(name):
                errors.append(f"{rel}: skill name '{name}' must be kebab-case")
            if name != entry.name:
                errors.append(
                    f"{rel}: frontmatter name '{name}' does not match directory '{entry.name}'"
                )

        if not description:
            errors.append(f"{rel}: missing required frontmatter key 'description'")

    return checked


def validate_agents(errors: list[str]) -> int:
    agents_dir = ROOT / "agents"
    if not agents_dir.is_dir():
        return 0

    checked = 0
    for entry in sorted(agents_dir.glob("*.md")):
        if entry.name.lower() == "readme.md":
            continue

        checked += 1
        rel = entry.relative_to(ROOT).as_posix()
        text = entry.read_text(encoding="utf-8")
        fm, err = parse_frontmatter(text)
        if err or fm is None:
            errors.append(f"{rel}: {err}")
            continue

        if not fm.get("name"):
            errors.append(f"{rel}: missing required frontmatter key 'name'")
        if not fm.get("description"):
            errors.append(f"{rel}: missing required frontmatter key 'description'")

    return checked


def iter_repo_text_files() -> list[Path]:
    files: list[Path] = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
        base = Path(dirpath)
        for filename in sorted(filenames):
            path = base / filename
            rel = path.relative_to(ROOT).as_posix()
            if rel in SKIP_FILES:
                continue
            if path.suffix.lower() in BINARY_EXTENSIONS:
                continue
            files.append(path)
    return files


def scan_forbidden(errors: list[str]) -> int:
    files = iter_repo_text_files()
    scanned = 0
    for path in files:
        try:
            content = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue

        scanned += 1
        rel = path.relative_to(ROOT).as_posix()
        for lineno, line in enumerate(content.splitlines(), start=1):
            for term, pattern in COMPILED_FORBIDDEN:
                if pattern.search(line):
                    errors.append(f"{rel}:{lineno}: forbidden V4-internal term '{term}'")
    return scanned


def main() -> int:
    errors: list[str] = []

    skill_count = validate_skills(errors)
    agent_count = validate_agents(errors)
    file_count = scan_forbidden(errors)

    if errors:
        print("check_public.py FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        print(
            f"\nFound {len(errors)} issue(s) across {skill_count} skills, "
            f"{agent_count} agents, {file_count} scanned files.",
            file=sys.stderr,
        )
        return 1

    print(
        f"check_public.py OK: {skill_count} skills, {agent_count} agents, "
        f"{file_count} files scanned — clean."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
