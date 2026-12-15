"""Penghitung keputusan untuk cuplikan tanpa komentar/string yang memuat kata kondisi."""
import re
from pathlib import Path

lines = Path(__file__).with_name('UserService.java').read_text(encoding='utf-8').splitlines()
pattern = re.compile(r'\b(?:if|for|while|case|catch)\b|&&|\|\||\?')
count = 0
for index, line in enumerate(lines, 1):
    decisions = pattern.findall(line)
    if decisions:
        print(f'{index:2d}  {", ".join(decisions):4s}  {line.strip()}')
        count += len(decisions)
print(f'CC = 1 + {count} = {1 + count}')
