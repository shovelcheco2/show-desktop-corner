import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import Meta from 'gi://Meta';
import St from 'gi://St';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

const SIZE = 2;              // px do gatilho no canto
const COOLDOWN_US = 600000;  // 0,6 s entre acionamentos

export default class ShowDesktopCorner extends Extension {
    enable() {
        this._hidden = [];
        this._last = 0;
        this._corner = new St.Widget({reactive: true, width: SIZE, height: SIZE});
        this._corner.connect('enter-event', () => {
            this._toggle();
            return Clutter.EVENT_PROPAGATE;
        });
        Main.layoutManager.addTopChrome(this._corner, {trackFullscreen: true});
        this._monitorsId = Main.layoutManager.connect('monitors-changed', () => this._place());
        this._place();
    }

    disable() {
        if (this._monitorsId)
            Main.layoutManager.disconnect(this._monitorsId);
        this._monitorsId = 0;
        this._corner?.destroy();
        this._corner = null;
        this._hidden = [];
    }

    _place() {
        const m = Main.layoutManager.primaryMonitor;
        if (!m || !this._corner)
            return;
        this._corner.set_position(m.x + m.width - SIZE, m.y + m.height - SIZE);
    }

    _toggle() {
        const now = GLib.get_monotonic_time();
        if (now - this._last < COOLDOWN_US)
            return;
        this._last = now;

        const ws = global.workspace_manager.get_active_workspace();
        const visible = global.display.get_tab_list(Meta.TabList.NORMAL, ws)
            .filter(w => !w.minimized);

        if (visible.length > 0) {
            this._hidden = visible;
            visible.forEach(w => w.minimize());
        } else {
            const alive = this._hidden.filter(w => w.get_compositor_private());
            [...alive].reverse().forEach(w => w.unminimize());
            if (alive.length)
                alive[0].activate(global.get_current_time());
            this._hidden = [];
        }
    }
}
