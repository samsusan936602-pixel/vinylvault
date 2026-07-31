import unittest
from pathlib import Path


class NavbarMobileLayoutTests(unittest.TestCase):
    def test_root_layout_declares_next16_smooth_scroll_behavior(self):
        repo_root = Path(__file__).resolve().parents[2]
        layout = (repo_root / "src/app/layout.js").read_text(encoding="utf-8")

        self.assertIn('data-scroll-behavior="smooth"', layout)

    def test_narrow_viewport_uses_compact_header_spacing(self):
        repo_root = Path(__file__).resolve().parents[2]
        navbar = (repo_root / "src/components/layout/Navbar.js").read_text(
            encoding="utf-8"
        )

        self.assertIn('px-3 sm:px-6', navbar)
        self.assertIn('gap-1 sm:gap-4', navbar)


if __name__ == "__main__":
    unittest.main()
