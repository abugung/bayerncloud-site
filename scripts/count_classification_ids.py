"""Zählt die Konzept-IDs in scripts/test_query.py und prüft sie auf Dubletten.

Nur lesen: keine Netzwerkzugriffe. Aufruf aus dem Repo-Root:
    python3 scripts/count_classification_ids.py
"""
import ast
import collections
import pathlib
import sys

SOURCE = pathlib.Path(__file__).with_name("test_query.py")
EXCLUDED = "d233c8f8-d8ec-4c40-99b5-f7193e1a19d3"  # Parkplatz


def load_ids(path: pathlib.Path) -> list[str]:
    tree = ast.parse(path.read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            isinstance(t, ast.Name) and t.id == "ids" for t in node.targets
        ):
            return ast.literal_eval(node.value)
    raise SystemExit("Keine Variable 'ids' in test_query.py gefunden")


def main() -> int:
    ids = load_ids(SOURCE)
    dupes = [i for i, n in collections.Counter(ids).items() if n > 1]
    print(f"IDs: {len(ids)}")
    print(f"Dubletten: {len(dupes)}")
    for d in dupes:
        print(f"  doppelt: {d}")
    print(f"Parkplatz enthalten: {EXCLUDED in ids}")
    return 1 if dupes or EXCLUDED in ids else 0


if __name__ == "__main__":
    sys.exit(main())
