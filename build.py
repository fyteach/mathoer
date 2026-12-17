#!/usr/bin/env python3
"""Check data/books.toml, then write data/books.js for the website.

Run this after every change to data/books.toml:

    python3 build.py

If anything is wrong, it says which book and what to fix, and leaves
data/books.js as it was, so the site keeps working.
"""
import difflib
import json
import re
import sys
from pathlib import Path

try:
    import tomllib  # Python 3.11 or newer
except ModuleNotFoundError:
    try:
        import tomli as tomllib
    except ModuleNotFoundError:
        try:
            from pip._vendor import tomli as tomllib  # the copy that comes with pip
        except ImportError:
            sys.exit("This needs Python 3.11 or newer. On an older one, run: python3 -m pip install tomli")

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "data" / "books.toml"
OUTPUT = ROOT / "data" / "books.js"
MOTIFS = ROOT / "js" / "motifs.js"

HEADER = """\
/**
 * QCC Mathematics & Computer Science — OER Books Catalog
 *
 * Written by build.py. Don't edit this file: the next run replaces it.
 * Edit data/books.toml, then run: python3 build.py
 */
"""

# What each book needs, and what may be left out
TEXT = ["id", "title", "shortTitle", "subtitle", "affiliation", "origin", "resourceType", "category",
        "edition", "license", "repository", "url", "description", "motif"]
LISTS = ["courses", "courseNames", "authors", "formats", "topics"]
NUMBERS = ["courseSort", "year"]
OPTIONAL = ["secondaryUrl", "secondaryLabel", "licenseNote"]
FIELDS = TEXT + LISTS + NUMBERS + OPTIONAL + ["palette"]

ORIGINS = ["qcc-faculty", "openstax", "community"]
TYPES = ["textbook", "workbook"]
GENERAL_SORT = 9000  # books with no course go after all the courses
COVER_TITLE_LENGTH = 22  # js/app.js cuts longer titles off on the cover


def is_text(value):
    return isinstance(value, str) and value.strip() != ""


def is_text_list(value):
    return isinstance(value, list) and len(value) > 0 and all(is_text(v) for v in value)


def is_number(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool)


def suggest(word, options):
    """' Did you mean "x"?' when something close exists."""
    close = difflib.get_close_matches(str(word), list(options), n=1)
    return f' Did you mean "{close[0]}"?' if close else ""


def one_of(options):
    return ", ".join(f'"{o}"' for o in options)


def check_site(data):
    """Everything in the file except the books."""
    problems = []
    known = ["lastUpdated", "department", "pathways", "categories", "licenseNotes", "books"]
    for name in data:
        if name not in known:
            problems.append(f'"{name}" isn\'t a part of this file.{suggest(name, known)}')
    if not is_text(data.get("lastUpdated")):
        problems.append('lastUpdated needs a date in quotes, like "December 16, 2026".')
    for name, needs in (("pathways", ["id", "label"]), ("categories", ["id", "label"]), ("books", [])):
        items = data.get(name)
        if not isinstance(items, list) or not items or not all(isinstance(i, dict) for i in items):
            problems.append(f"There must be at least one [[{name}]] block.")
            continue
        for number, item in enumerate(items, 1):
            for field in needs:
                if not is_text(item.get(field)):
                    problems.append(f"[[{name}]] block {number} needs {field}, in quotes.")
            if name == "pathways" and not is_text_list(item.get("courses")):
                problems.append(f'[[pathways]] block {number} needs courses, like ["MA-119", "MA-121"].')
    notes = data.get("licenseNotes")
    if not isinstance(notes, dict) or not all(is_text(v) for v in notes.values()):
        problems.append("[licenseNotes] must be there, with each sentence in quotes.")
    return problems


def check_book(book, courses, categories, motifs, license_notes):
    """One book on its own. Returns (problems, reminders)."""
    problems, reminders = [], []
    general = book.get("courses") == []  # not tied to a course

    for field in book:
        if field not in FIELDS:
            problems.append(f'"{field}" isn\'t a field the site uses.{suggest(field, FIELDS)}')
    for field in TEXT:
        if field not in book:
            problems.append(f"{field} is missing.")
        elif not is_text(book[field]):
            problems.append(f"{field} needs some text in quotes.")
    for field in LISTS:
        if field not in book:
            if field == "courses":
                problems.append("courses is missing. If the book isn't tied to a course, write courses = []")
            elif not (general and field == "courseNames"):
                problems.append(f"{field} is missing.")
        elif general and field in ("courses", "courseNames"):
            if book[field] != []:
                problems.append("courses is empty, so delete the courseNames line, or list the courses.")
        elif not is_text_list(book[field]):
            problems.append(f'{field} needs a list of text, like ["One", "Two"].')
    for field in NUMBERS:
        if field not in book:
            if not (general and field == "courseSort"):
                problems.append(f"{field} is missing.")
        elif not is_number(book[field]):
            problems.append(f"{field} needs a number, without quotes.")
    for field in OPTIONAL:
        if field in book and not is_text(book[field]):
            problems.append(f"{field} needs some text in quotes. If there is none, delete the line.")

    def text(field):
        return book[field] if is_text(book.get(field)) else None

    if text("id") and not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", book["id"]):
        problems.append("id can only have lowercase letters, numbers, and single hyphens between them.")

    if is_text_list(book.get("courses")):
        for course in book["courses"]:
            if course not in courses:
                problems.append(f'courses: "{course}" isn\'t in a course group, so it would be missing from the '
                                f"course menu.{suggest(course, courses)} If it is a new course, add it to a "
                                "courses list under [[pathways]].")
        if is_text_list(book.get("courseNames")) and len(book["courses"]) != len(book["courseNames"]):
            problems.append(f'courses has {len(book["courses"])} but courseNames has {len(book["courseNames"])}. '
                            "Give one name for each course, in the same order.")

    for field, options in (("origin", ORIGINS), ("resourceType", TYPES), ("category", categories)):
        if text(field) and book[field] not in options:
            problems.append(f'{field}: "{book[field]}" must be one of {one_of(options)}.')
    if text("motif") and book["motif"] not in motifs:
        problems.append(f'motif: there is no drawing called "{book["motif"]}" in js/motifs.js.'
                        f'{suggest(book["motif"], motifs)}')

    for field in ("url", "secondaryUrl"):
        if text(field) and not re.fullmatch(r"https?://[^\s/]+\.\S+", book[field]):
            problems.append(f'{field}: "{book[field]}" must be a full address that starts with https://')
    if "secondaryLabel" in book and "secondaryUrl" not in book:
        problems.append("secondaryLabel is there, but secondaryUrl is missing.")

    if text("license"):
        name = book["license"]
        if name.upper().replace(" ", "").startswith("CC0"):
            problems.append(f'license: write "Public Domain / CC0" instead of "{name}".')
        elif name.upper().startswith("CC") and not re.fullmatch(r"CC BY(-NC)?(-SA|-ND)? [\d.]+( [A-Z]{2})?", name):
            problems.append(f'license: write "{name}" the way the others are written, like "CC BY-NC-SA 4.0".')
        else:
            kind = re.match(r"CC BY[A-Z-]*|Public Domain", name)
            if not text("licenseNote") and (not kind or kind.group() not in license_notes):
                problems.append(f'license: there is no sentence for "{name}" under [licenseNotes]. '
                                "Add one there, or give this book a licenseNote.")
    if book.get("origin") == "openstax" and not text("licenseNote"):
        reminders.append("The other OpenStax books have a licenseNote about AI. This one doesn't.")

    palette = book.get("palette")
    if not isinstance(palette, dict) or sorted(palette) != ["accent", "bg", "ink"]:
        problems.append('palette needs three colors, like { bg = "#0B2545", accent = "#D4A353", ink = "#FFFFFF" }.')
    else:
        for part, color in palette.items():
            if not isinstance(color, str) or not re.fullmatch(r"#[0-9A-Fa-f]{6}", color):
                problems.append(f'palette: {part} must be a color like "#0B2545".')

    if text("shortTitle") and len(book["shortTitle"]) > COVER_TITLE_LENGTH:
        reminders.append(f'shortTitle has {len(book["shortTitle"])} characters. The cover only shows the first '
                         f'{COVER_TITLE_LENGTH}: "{book["shortTitle"][:COVER_TITLE_LENGTH]}".')
    return problems, reminders


def show(title, groups):
    print(title)
    for name, messages in groups:
        print(f"\n  {name}")
        for message in messages:
            print(f"    - {message}")


def main():
    try:
        source = SOURCE.read_text(encoding="utf-8")
        data = tomllib.loads(source)
    except FileNotFoundError:
        sys.exit("Can't find data/books.toml.")
    except UnicodeDecodeError:
        sys.exit("Stopped: data/books.toml must be saved as UTF-8 text. data/books.js was not changed.")
    except tomllib.TOMLDecodeError as error:
        sys.exit(f"Stopped: data/books.toml has a typing mistake. data/books.js was not changed.\n\n  {error}\n\n"
                 "Look on that line, or just above it, for a missing quotation mark, comma, or bracket.")

    problems, reminders = [], []
    site_problems = check_site(data)
    if site_problems:
        problems.append(("Top of the file", site_problems))
    else:
        courses = {c for pathway in data["pathways"] for c in pathway["courses"]}
        categories = [c["id"] for c in data["categories"] if c["id"] != "all"]
        motifs = re.findall(r'^\s*"([\w-]+)":\s*\(', MOTIFS.read_text(encoding="utf-8"), re.M)
        lines = [n for n, line in enumerate(source.splitlines(), 1) if re.match(r"\s*\[\[\s*books\s*\]\]", line)]
        seen = {"id": {}, "url": {}}

        for number, book in enumerate(data["books"]):
            where = f" (line {lines[number]})" if len(lines) == len(data["books"]) else ""
            name = str(book.get("id") or book.get("title") or f"Book {number + 1}")
            wrong, remind = check_book(book, courses, categories, motifs, data["licenseNotes"])
            for field, found in seen.items():
                value = book.get(field)
                if not is_text(value):
                    continue
                value = value.rstrip("/").lower()
                if value in found and field == "id":
                    wrong.append(f"Another book already has this id{found[value]}. Each book needs its own.")
                elif value in found:
                    remind.append(f"Same link as another book{found[value]}. Is it in the catalog twice?")
                found.setdefault(value, where)
            if wrong:
                problems.append((name + where, wrong))
            if remind:
                reminders.append((name + where, remind))

    if problems:
        count = sum(len(messages) for _, messages in problems)
        show(f"Stopped: {count} thing{'s' if count > 1 else ''} to fix in data/books.toml. "
             "data/books.js was not changed.", problems)
        if reminders:
            print()
            show("Also worth a look:", reminders)
        sys.exit(1)

    for book in data["books"]:
        if not book["courses"]:
            book.setdefault("courseNames", [])
            book.setdefault("courseSort", GENERAL_SORT)

    script = f"{HEADER}window.QCC_OER_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};\n"
    total = f'{len(data["books"])} books'
    if OUTPUT.exists() and OUTPUT.read_text(encoding="utf-8") == script:
        print(f"All good: {total} checked. data/books.js was already up to date.")
    else:
        OUTPUT.write_bytes(script.encode("utf-8"))
        print(f"All good: {total} checked. data/books.js is updated.")
    if reminders:
        print()
        show("Worth a look (the site works either way):", reminders)


if __name__ == "__main__":
    main()
