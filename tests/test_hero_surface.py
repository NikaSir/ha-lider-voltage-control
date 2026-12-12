"""Regression guard for the theme-aware rack card."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
FRONTEND = ROOT / "custom_components/lider_voltage_control/frontend"
ARTIFACTS = ("lider-voltage-control-panel-core.js", "lider-voltage-control-panel.js")
SURFACE = "color-mix(in srgb,#9a8265 11%,var(--lider-card))"


class HeroSurfaceTests(unittest.TestCase):
    def test_rack_photo_surface_is_flat_and_theme_aware(self):
        for name in ARTIFACTS:
            with self.subTest(artifact=name):
                source = (FRONTEND / name).read_text(encoding="utf-8")
                rules = re.findall(r"\.rack-photo\{([^{}]*)\}", source)
                self.assertTrue(rules, "Missing rack photo selector")
                backgrounds = [
                    value.strip()
                    for rule in rules
                    for value in re.findall(r"(?:^|;)background\s*:\s*([^;]+)", rule)
                ]
                self.assertTrue(backgrounds, "Rack photo surface must be explicit, not inherited")
                for value in backgrounds:
                    self.assertEqual(value, SURFACE, "Rack photo surface must use the active theme card surface")
                for rule in rules:
                    self.assertNotIn("gradient(", rule)


if __name__ == "__main__":
    unittest.main()
