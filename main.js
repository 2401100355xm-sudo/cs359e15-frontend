(() => {
  'use strict';

  const rawBaseUrl = window.APP_CONFIG?.API_BASE_URL || 'http://localhost:30000';
  const apiBaseUrl = rawBaseUrl.replace(/\/$/, '');

  const app = Vue.createApp({
    data() {
      return {
        items: [],
        loading: false,
        errorMessage: '',
        endpoint: `${apiBaseUrl}/notes_from_b`
      };
    },
    mounted() {
      this.loadItems();
    },
    methods: {
      async loadItems() {
        this.loading = true;
        this.errorMessage = '';

        try {
          const response = await axios.get(this.endpoint, { timeout: 10000 });
          if (!Array.isArray(response.data)) {
            throw new Error('バックエンドから配列形式のJSONが返されませんでした。');
          }
          this.items = response.data;
        } catch (error) {
          this.items = [];
          if (error.response) {
            this.errorMessage = `HTTP ${error.response.status}: ${error.response.data?.error || 'サーバエラー'}`;
          } else if (error.code === 'ECONNABORTED') {
            this.errorMessage = '接続がタイムアウトしました。';
          } else {
            this.errorMessage = error.message || 'バックエンドへ接続できません。';
          }
          console.error('データの取得に失敗しました', error);
        } finally {
          this.loading = false;
        }
      }
    }
  });

  app.mount('#app');
})();
