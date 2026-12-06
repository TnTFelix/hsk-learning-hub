export default {
  accountId: 'ac3437c9c70aeeb2e8f6f4a72e6d07a0',
  worker: {
    name: 'hsk-gemini-proxy',
    entrypoint: './src/index.js',
    compatibilityDate: '2026-11-30',
    placement: {
      mode: 'targeted',
      region: 'gcp:us-east4',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    env: {
      DB: {
        type: 'd1',
        name: 'hsk-users-db',
        id: '83a41faf-e10c-4cb3-854b-efed6ee59569',
      },
    },
  },
};
