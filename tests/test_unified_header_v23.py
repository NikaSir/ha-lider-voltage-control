from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PANEL = (ROOT / "custom_components/lider_voltage_control/frontend/lider-voltage-control-panel.js").read_text(encoding="utf-8")
SOURCE = (ROOT / "custom_components/lider_voltage_control/frontend/lider-voltage-control-panel-core.js").read_text(encoding="utf-8")
SHELL = (ROOT / "templates/shell_v2/nikas-specialized-shell.js").read_text(encoding="utf-8")


def test_refresh_action_follows_the_active_ha_theme():
    for artifact in (SOURCE, PANEL):
        assert "this._hass?.themes?.darkMode" in artifact
        assert "--refresh-arrow:#000;--refresh-surface:#fff" in artifact
        assert "--refresh-arrow:#fff;--refresh-surface:color-mix" in artifact
        assert ".refresh{justify-self:end;color:var(--refresh-arrow);background:var(--refresh-surface)}" in artifact
    assert '.nikas-shell__side-action--refresh[data-nikas-color-mode="light"]{color:#000;background:#fff}' in SHELL

def test_header_supports_zont_style_desktop_and_compact_mobile():
    for artifact in (SOURCE, PANEL):
        assert ".app[data-layout=wide] .desktop-brand" in artifact
        assert 'header.insertBefore(this._tabs, menu)' in artifact
        assert 'layout === "phone" ? this._refreshStatus : this._viewport' in artifact
