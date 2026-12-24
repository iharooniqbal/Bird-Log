document.addEventListener('DOMContentLoaded', () => {
  BL.router.register('dashboard', el => BL.modules.dashboard.render(el));
  BL.router.register('items', el => BL.modules.items.render(el));
  BL.router.register('logs', el => BL.modules.logs.render(el));
  BL.router.register('settings', el => BL.modules.settings.render(el));
  BL.app.init();
});
