const countDownActions = dispatcher => // este es el creador de la accion.
({
    tick(currentCount) {
        dispatcher.handleAction({ type: 'TICK' });
    },
    reset(count) {
        dispatcher.handleAction({ type: 'RESET', count });
    }
})