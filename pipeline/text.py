"""Text clean-up shared by every pipeline script. Standard library only, so provincial_trade.py (which runs
without the pipeline requirements) can use it too."""

from __future__ import annotations

EM_DASH = chr(0x2014)


def no_em_dash(value):
    """Copy of value (str, list or dict, nested) with every em dash removed. PNWER's site uses none, so every file the
    pipeline publishes goes through this: text on both sides of a dash is joined with ", ", and a lone dash means "n/a"."""
    if isinstance(value, str):
        if EM_DASH not in value:
            return value
        if value.strip() == EM_DASH:
            return "n/a"
        parts = [p.strip() for p in value.split(EM_DASH)]
        return ", ".join(p for p in parts if p)
    if isinstance(value, list):
        return [no_em_dash(v) for v in value]
    if isinstance(value, dict):
        return {k: no_em_dash(v) for k, v in value.items()}
    return value
