#!/usr/bin/env python3
"""Walk an ETH course-catalogue (VVZ) programme tree and print every course it offers,
each one with the exact section it sits in.

Why this exists. A VVZ course page ("Offered in" table) prints section names like
"Core Courses" or "Elective Courses" WITHOUT naming the parent major, so a course listed
in two majors looks ambiguous from that page. Walking the programme tree instead gives the
full path - "Majors > Major in Secure and Reliable Systems > Elective Courses" - so a
course's category is read, never inferred. One listing covers a whole programme.

Usage:
    python3 scripts/vvz-walk.py <abschnittId> <semkez> [out.tsv]
    python3 scripts/vvz-walk.py 125312 2027S cs-master-2027S.tsv

semkez is 2026W for an autumn semester, 2027S for a spring one.
Output columns: section path, course code, title, ECTS, type, lecturers, lerneinheitId,
listing comment.

Finding a programme's abschnittId. It changes every semester, and there is no index page
(sucheLehrangebotPre.view answers 403). Two ways:
  - From any course of that programme: its "Offered in" row links to a section; open
    sucheLehrangebot.view?abschnittId=<that one>&semkez=<SEM>&lang=en and the FIRST
    td-level link on the page is the programme root.
  - Probe: the roots of all programmes of one semester sit in a contiguous id block
    (2026W around 122750-122900, 2027S around 125260-125420). Fetch every 10th id and
    read the first td-level cell - that names the programme.

Roots seen in December 2026:
    programme                                  2026W    2027S
    Computer Science Bachelor                  122754   125279
    Computer Science Master                    122778   125312
    Cyber Security Master                      122879   125395
    Data Science Master                        122864   125387
    Mathematics Bachelor                       122755   125270
    Mathematics Master                         122779   125318
    Physics Bachelor                           122756   125282
    Physics Master                             122818   125340
    Computational Biology and Bioinformatics   122814   125333
    Robotics, Systems and Control Master       122826   125346
Applied Mathematics Master has no section tree of its own; it draws on D-MATH's offering.

Assessment mode still needs one fetch per course:
    lerneinheit.view?lerneinheitId=<ID>&semkez=<SEM>&ansicht=LEISTUNGSKONTROLLE&lang=en
"""
import re
import sys
import html
import time
import urllib.request

B = "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/"


def get(u, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(u, headers={"User-Agent": "curl/8"})
            return urllib.request.urlopen(req, timeout=40).read().decode("utf-8", "replace")
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(2)


def txt(t):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", t))).strip()


def walk(root, sem):
    """Read each course row, keeping its listing comment separate from its title."""
    out, page = [], 1
    while True:
        h = get(B + "sucheLehrangebot.view?abschnittId=%s&semkez=%s&ansicht=1&lang=en&seite=%d"
                % (root, sem, page))
        m = re.search(r"Page\s*(\d+)\s*of\s*(\d+)", txt(h))
        last = int(m.group(2)) if m else 1
        path = []
        for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", h, re.S):
            # A section header row. Its nesting depth is drawn with repeated arrow images.
            lv = re.search(r'class="td-level">(.*?)</td>', tr, re.S)
            if lv:
                depth = lv.group(1).count("levelIndicator")
                path = path[:depth] + [txt(lv.group(1))]
                continue
            tds = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
            if len(tds) < 6:
                continue
            code = txt(tds[0])
            if not re.match(r"^\d{3}-\d{4}-\d{2}[A-Z]$", code):
                continue
            title_cell = tds[1]
            comment = re.search(r'<div class="kommentar-le">(.*?)</div>', title_cell, re.S)
            if comment:
                title_cell = title_cell[:comment.start()] + title_cell[comment.end():]
            lid = re.search(r"lerneinheitId=(\d+)", title_cell) or re.search(r"lerneinheitId=(\d+)", tds[0])
            out.append((" > ".join(path[1:]), code, txt(title_cell), txt(tds[3]),
                        txt(tds[2]), txt(tds[-1]), lid.group(1) if lid else "",
                        txt(comment.group(1)) if comment else ""))
        if page >= last:
            break
        page += 1
    return out


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    rows = walk(sys.argv[1], sys.argv[2])
    body = "".join("\t".join(r) + "\n" for r in rows)
    if len(sys.argv) > 3:
        with open(sys.argv[3], "w") as fh:
            fh.write(body)
    else:
        sys.stdout.write(body)
    print("rows %d, distinct codes %d, sections %d"
          % (len(rows), len({r[1] for r in rows}), len({r[0] for r in rows})), file=sys.stderr)
