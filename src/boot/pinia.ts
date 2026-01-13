import { boot } from 'quasar/wrappers';
import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';

// Create Pinia instance
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

export default boot(({ app }) => {
  app.use(pinia);
});
