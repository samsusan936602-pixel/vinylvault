import json
import tempfile
import unittest
import zipfile
from pathlib import Path

from PIL import Image

from scraper.convert_images_to_webp import MigrationError, run_migration, sha256_file


class MigrationTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.repo = Path(self.temp_dir.name) / "web28"
        self.backups = Path(self.temp_dir.name) / "web28-backups"
        self.image_dir = self.repo / "public" / "images" / "products"
        self.catalog = self.repo / "public" / "data" / "products.json"
        self.image_dir.mkdir(parents=True)
        self.catalog.parent.mkdir(parents=True)

        products = []
        colors = [(90, 40, 20), (140, 90, 50), (30, 30, 30), (210, 170, 90)]
        color_index = 0
        for product_number in range(1, 3):
            product_id = f"VV-{product_number:03d}"
            images = []
            for image_number in range(1, 3):
                filename = f"{product_id}-{image_number}.jpg"
                Image.new("RGB", (800, 800), colors[color_index]).save(
                    self.image_dir / filename,
                    "JPEG",
                    quality=90,
                )
                color_index += 1
                images.append(f"/images/products/{filename}")
            products.append({"id": product_id, "images": images})

        self.catalog.write_text(
            json.dumps(products, indent=2),
            encoding="utf-8",
        )

    def tearDown(self):
        self.temp_dir.cleanup()

    def test_success_creates_verified_backup_and_replaces_images(self):
        result = run_migration(
            self.repo,
            self.backups,
            expected_count=4,
            stamp="20260728-120000",
        )

        self.assertEqual(result["converted"], 4)
        self.assertTrue(result["backup"].exists())
        self.assertTrue(result["backup_sha256"].exists())
        self.assertEqual(list(self.image_dir.glob("*.jpg")), [])
        self.assertEqual(len(list(self.image_dir.glob("*.webp"))), 4)

        with zipfile.ZipFile(result["backup"]) as archive:
            self.assertIsNone(archive.testzip())
            self.assertEqual(len(archive.namelist()), 6)
            self.assertIn("SHA256SUMS.txt", archive.namelist())
            backed_up = json.loads(
                archive.read("public/data/products.json").decode("utf-8")
            )
            self.assertTrue(
                all(
                    path.endswith(".jpg")
                    for product in backed_up
                    for path in product["images"]
                )
            )

        expected_hash = sha256_file(result["backup"])
        self.assertIn(
            expected_hash,
            result["backup_sha256"].read_text(encoding="utf-8"),
        )

        migrated = json.loads(self.catalog.read_text(encoding="utf-8"))
        self.assertTrue(
            all(
                path.endswith(".webp")
                for product in migrated
                for path in product["images"]
            )
        )
        for image_path in self.image_dir.glob("*.webp"):
            with Image.open(image_path) as image:
                self.assertEqual(image.format, "WEBP")
                self.assertEqual(image.size, (800, 800))

    def test_failed_conversion_preserves_json_and_jpgs(self):
        (self.image_dir / "VV-001-1.jpg").write_bytes(b"not-an-image")
        original_json = self.catalog.read_bytes()

        with self.assertRaises(MigrationError):
            run_migration(
                self.repo,
                self.backups,
                expected_count=4,
                stamp="20260728-120001",
            )

        self.assertEqual(self.catalog.read_bytes(), original_json)
        self.assertEqual(len(list(self.image_dir.glob("*.jpg"))), 4)
        self.assertEqual(list(self.image_dir.glob("*.webp")), [])
        self.assertEqual(len(list(self.backups.glob("*.zip"))), 1)


if __name__ == "__main__":
    unittest.main()
