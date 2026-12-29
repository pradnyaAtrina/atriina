(function () {
    'use strict';
    class Component extends PageLogic {
        state = { playing: true };
        componentDidMount() { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.setState({ playing: false }); }
        renderVals() { const s = this.state; return { ps: s.playing ? 'running' : 'paused', playLabel: s.playing ? 'Pause' : 'Play', toggle: () => this.setState({ playing: !s.playing }) }; }
    }
    startPart('page', Component);
})();
