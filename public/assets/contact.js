(function () {
    'use strict';
    const opened = Date.now();
class Component extends PageLogic {
        state = { sent: false, text: '', mail: '', now: new Date() };
        componentDidMount() { this.timer = setInterval(() => this.setState({ now: new Date() }), 30000); }
        componentWillUnmount() { clearInterval(this.timer); }
        renderVals() {
            return {
                yes: true,
                sent: this.state.sent,
                text: this.state.text,
                mail: this.state.mail,
                open: !this.state.sent,
                time: this.state.now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }),
                submit: (e) => {
                    e.preventDefault();
                    const f = new FormData(e.target);
                    const text = `${f.get('goal')}\n\nAbout: ${f.get('topic')}\nStart with: ${f.get('start')}\n\n${f.get('name')}\n${f.get('company')}\n${f.get('email')}`;
                    const mail = `mailto:sales@atriina.com?subject=${encodeURIComponent(`${f.get('topic')}: ${f.get('company')}`)}&body=${encodeURIComponent(text)}`;
                    const form = e.target;
                    fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ subject: `${f.get('topic')}: ${f.get('company')}`, text, email: f.get('email'), website: f.get('website'), elapsed: Date.now() - opened }) })
                        .then((r) => { if (!r.ok) throw new Error(); form.reset(); alert('Thank you. Your message has been sent.'); })
                        .catch(() => this.setState({ sent: true, text, mail }));
                },
                reset: () => this.setState({ sent: false }),
            };
        }
    }
    startPart('page', Component);
})();
