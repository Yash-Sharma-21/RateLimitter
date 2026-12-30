import env from "./env";

export const serverConfig=Object.freeze({
    port:env.PORT,
    env:env.NODE_ENV,
    bodyLimit:'1mb',
    trustProxy:true,
    shutdownTimeoutsMs:10_000,
});
export default serverConfig;