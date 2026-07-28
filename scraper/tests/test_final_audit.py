import subprocess
import sys
import unittest
from pathlib import Path


class FinalAuditTests(unittest.TestCase):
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
