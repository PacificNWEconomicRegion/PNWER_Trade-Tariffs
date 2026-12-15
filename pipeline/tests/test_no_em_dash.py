"""Every file the pipeline publishes goes through no_em_dash (PNWER's site uses no em dashes)."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from common import no_em_dash  # noqa: E402

EM = chr(0x2014)


class NoEmDash(unittest.TestCase):
    def test_spaced_and_unspaced_dashes_become_commas(self):
        self.assertEqual(no_em_dash(f"New tariffs {EM} Department of Finance"), "New tariffs, Department of Finance")
        self.assertEqual(no_em_dash(f"tariffs{EM}again"), "tariffs, again")

    def test_a_lone_dash_means_not_available(self):
        self.assertEqual(no_em_dash(EM), "n/a")

    def test_nested_values_are_cleaned_and_others_kept(self):
        self.assertEqual(no_em_dash({"a": [f"{EM} lead", 3, None], "b": "plain"}), {"a": ["lead", 3, None], "b": "plain"})


if __name__ == "__main__":
    unittest.main()
