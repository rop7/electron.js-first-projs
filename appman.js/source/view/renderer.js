new Vue({
  el: "#app",
  vuetify: new Vuetify(),
  data() {
    return {
      apps: [],
      search: '',
      settings: {}
    };
  },
  computed: {
    filteredApps() {
      return this.apps.filter(app => app.name.toLowerCase().includes(this.search.toLowerCase()));
    }
  },
  methods: {
    async clickOut() {
      await window.electronAPI.hideSelf();
    },
    async launchApp(path) {
      await window.electronAPI.launchApp(path);
    }
  },
  async mounted() {

    this.apps = await window.electronAPI.getApps();
    this.settings = await window.electronAPI.getSettings();

    window.electronAPI.onDBusEvent(async (event, generalSettings) => {
      
      console.log("window.electronAPI.onSettingsGeneralChange");
      console.log("event: " + event);
      console.log('generalSettings: ' + generalSettings);

      this.settings = await window.electronAPI.getSettings();
      
    });

    window.addEventListener("keydown", async (event) => {
      if (event.key === "Escape") {
        await window.electronAPI.hideSelf();
      }
    });

  },
  watch: {
    apps(newApps, oldApps) {
      console.log("apps list changed to new: ", newApps);
      console.log("apps list changed from old: ", oldApps);
    }
  }
});
