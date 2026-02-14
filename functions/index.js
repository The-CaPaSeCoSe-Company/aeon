const { onRequest } = require("firebase-functions/v2/https");
const next = require("next");

const isDev = process.env.NODE_ENV !== "production";

// Next.js app is now in the same directory as the function
const nextjsApp = next({
    dev: isDev,
    conf: {
        distDir: ".next", // Build is copied to functions/.next
    },
});

const nextjsHandle = nextjsApp.getRequestHandler();

exports.nextjsServer = onRequest(
    {
        memory: "2GiB",
        timeoutSeconds: 60,
        maxInstances: 10,
    },
    async (req, res) => {
        try {
            await nextjsApp.prepare();
            return nextjsHandle(req, res);
        } catch (error) {
            console.error("Error handling request:", error);
            res.status(500).send("Internal Server Error: " + error.message);
        }
    }
);
