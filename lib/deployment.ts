// Next inlines this value from next.config.ts. NODE_ENV is production even on previews.
export const productionBuild = process.env.RC_LIVE_BUILD === "1";
export const publicRobots = { index: productionBuild, follow: productionBuild };
