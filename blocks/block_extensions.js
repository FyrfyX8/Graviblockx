import * as Blockly from 'blockly'

Blockly.Extensions.register('init_hat_cap', function () {
    this.hat = 'cap';
});

Blockly.Extensions.registerMixin('update_hat_cap', {
    updateHat: function() {
        this.hat = 'cap';

        if (this.rendered) {
            this.initSvg();
            this.render();
        }
    }
});