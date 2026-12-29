(function () {
    'use strict';
    class Component extends PageLogic {
        state = { v: 'generic' };
        renderVals() {
            const o = {};
            for (const k of ['generic', 'wealth', 'goods']) {
                const on = this.state.v === k;
                o['on_' + k] = on; o['bg_' + k] = on ? '#ffffff' : '#0f2624'; o['fg_' + k] = on ? '#0f2624' : '#ffffff';
                o['pick_' + k] = () => this.setState({ v: k });
            }
            return o;
        }
    }
    startPart('page', Component);
})();
