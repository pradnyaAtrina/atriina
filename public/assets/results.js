(function () {
    'use strict';
    class Component extends PageLogic {
        state = { people: '15', hours: '10', rate: '60', saved: '30', weeks: '46', cost: '75000' };
        renderVals() {
            const s = this.state, n = (k) => Math.max(0, parseFloat(s[k]) || 0);
            const set = (k) => (e) => this.setState({ [k]: e.target.value });
            const usd = (v) => (v < 0 ? '-$' : '$') + Math.abs(Math.round(v)).toLocaleString('en-US');
            const h = n('people') * n('hours') * n('weeks') * Math.min(100, n('saved')) / 100;
            const value = h * n('rate'), cost = n('cost'), months = value > 0 ? cost / value * 12 : 0;
            return {
                ...s, set_people: set('people'), set_hours: set('hours'), set_rate: set('rate'), set_saved: set('saved'), set_weeks: set('weeks'), set_cost: set('cost'),
                r_hours: Math.round(h).toLocaleString('en-US'), r_value: usd(value), r_net: usd(value - cost),
                r_pay: value <= 0 ? 'No return yet' : months > 60 ? 'Over 5 years' : months.toFixed(1) + ' months'
            };
        }
    }
    startPart('page', Component);
})();
