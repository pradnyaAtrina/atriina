(function () {
    'use strict';
    class Component extends PageLogic {
        state = { stats: false, ads: false, saved: false };
        read() {
            let c = null;
            try { c = JSON.parse(localStorage.getItem('atrina-cookie-choice')); } catch (e) { }
            if (c && Date.now() - c.at > 365 * 864e5) c = null;
            if (this.gpc) return { stats: false, ads: false, at: 0 };
            return c;
        }
        write(stats, ads) {
            const c = { stats: stats && !this.gpc, ads: ads && !this.gpc, at: Date.now() };
            try { localStorage.setItem('atrina-cookie-choice', JSON.stringify(c)); } catch (e) { }
            window.dispatchEvent(new CustomEvent('atrina-cookie-choice', { detail: c }));
        }
        get gpc() { return navigator.globalPrivacyControl === true; }
        sync = (e) => {
            const c = (e && e.detail) || this.read();
            if (c) this.setState({ stats: c.stats, ads: c.ads, saved: true });
        };
        componentDidMount() { this.sync(); window.addEventListener('atrina-cookie-choice', this.sync); }
        componentWillUnmount() { window.removeEventListener('atrina-cookie-choice', this.sync); }
        renderVals() {
            const { stats, ads, saved } = this.state;
            const on = (v) => (v ? 'on' : 'off');
            const set = (k) => (e) => this.setState({ [k]: e.target.checked, saved: false });
            let status = 'Not saved yet. Both stay off until you save a choice.';
            if (this.gpc) status = 'Your browser sent a Global Privacy Control signal. Your opt-out is in place, and both stay off while the signal is on.';
            else if (saved) status = `Saved. Analytics cookies are ${on(stats)} and advertising cookies are ${on(ads)}.`;
            else if (this.read()) status = 'You have changes that are not saved yet.';
            return {
                Stats: stats, Ads: ads, status,
                setStats: set('stats'),
                setAds: set('ads'),
                save: () => this.write(stats, ads),
                none: () => this.write(false, false),
            };
        }
    }
    startPart('page', Component);
})();
