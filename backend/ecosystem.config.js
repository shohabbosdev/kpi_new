module.exports = {
	apps: [
	{
	name: "my-app",
	script: "./index.js",
	instances: "max",
	exec_mode: "cluster",
	env: {
	 NODE_ENV: "production",
	},
	env_production: {
	 NODE_ENV: "production",
	},
	env_development: {
	 NODE_ENV: "development",
	},
	watch: ".",
	watch_delay: 1000,
	ignore_watch : ["node_modules", "client/img", "\\.git", "*.log", "uploads"],
	},
	],
 };
 