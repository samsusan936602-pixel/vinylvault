#!/usr/bin/env python3
"""Add CCPA 'Do Not Sell My Info' and Warranty links to all HTML footers."""
import os, re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

ACCESSIBILITY_LINK = '<li><a href="/policies/accessibility.html">Accessibility</a></li>\n        </ul>'
REPLACEMENT = (
    '<li><a href="/policies/accessibility.html">Accessibility</a></li>\n'
    '          <li><a href="/policies/warranty.html">Warranty</a></li>\n'
    '          <li><a href="/policies/ccpa-notice.html">Do Not Sell My Info</a></li>\n'
    '        </ul>'
)

CCPA_INSERT = (
    '<div style="text-align:center;padding:8px 0;">'
    '<a href="/policies/ccpa-notice.html" '
    'style="font-size:0.75rem;color:rgba(245,230,211,0.4);">'
    'Do Not Sell My Personal Information</a></div>\n    '
)

fixed = 0
for root, dirs, files in os.walk(BASE):
    if '.git' in root:
        continue
    for f in files:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(root, f)
        content = open(fp, encoding='utf-8').read()

        if 'ccpa-notice' in content:
            continue

        changed = False

        # Case 1: has Accessibility link in footer
        if ACCESSIBILITY_LINK in content:
            content = content.replace(ACCESSIBILITY_LINK, REPLACEMENT)
            changed = True
        # Case 2: has footer-bottom but no Accessibility link
        elif 'footer-bottom' in content:
            content = content.replace('<div class="footer-bottom">', CCPA_INSERT + '<div class="footer-bottom">', 1)
            changed = True
        # Case 3: has copyright but different structure
        elif 'VinylVault LLC' in content and '</footer>' in content:
            insert = '\n<div style="text-align:center;padding:8px 0;"><a href="/policies/ccpa-notice.html" style="font-size:0.75rem;color:rgba(245,230,211,0.4);">Do Not Sell My Personal Information</a></div>\n'
            content = content.replace('</footer>', insert + '</footer>', 1)
            changed = True

        if changed:
            open(fp, 'w', encoding='utf-8').write(content)
            fixed += 1
            print(f'Fixed: {os.path.relpath(fp, BASE)}')

print(f'\nTotal fixed: {fixed}')