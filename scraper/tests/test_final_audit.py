import json
import subprocess
import sys
import unittest
from pathlib import Path


class FinalAuditTests(unittest.TestCase):
    def test_security_overrides_pin_safe_nextjs_transitive_versions(self):
        repo_root = Path(__file__).resolve().parents[2]
        package = json.loads((repo_root / "package.json").read_text(encoding="utf-8"))

        self.assertEqual(package["overrides"]["postcss"], "8.5.24")
        self.assertEqual(package["overrides"]["sharp"], "0.35.3")

    def test_sitemap_is_explicitly_static_for_next_16_export(self):
        repo_root = Path(__file__).resolve().parents[2]
        sitemap = (repo_root / "src" / "app" / "sitemap.js").read_text(
            encoding="utf-8"
        )

        self.assertIn("export const dynamic = 'force-static';", sitemap)

    def test_current_project_passes_nextjs_asset_audit(self):
        repo_root = Path(__file__).resolve().parents[2]
        result = subprocess.run(
            [sys.executable, "scraper/final_audit.py"],
            cwd=repo_root,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
        )

        output = result.stdout + result.stderr
        self.assertEqual(result.returncode, 0, output)
        self.assertIn("Sitemap URLs: 126", output)
        self.assertIn("=== FINAL STATUS: ALL CHECKS PASSED ===", output)


if __name__ == "__main__":
    unittest.main()
