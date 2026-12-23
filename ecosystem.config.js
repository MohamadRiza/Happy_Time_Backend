module.exports = {
  apps: [
    {
      name: 'happytime-backend',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      max_memory_restart: '400M',
      node_args: '--max-old-space-size=384',
      kill_timeout: 5000,
      exp_backoff_restart_delay: 200,
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
    },
  ],
};
