const tls = require("node:tls");

const servers = [
  ["159.41.197.47", "ac-r8loa31-shard-00-00.ycixkty.mongodb.net"],
  ["159.41.197.57", "ac-r8loa31-shard-00-01.ycixkty.mongodb.net"],
  ["159.41.197.74", "ac-r8loa31-shard-00-02.ycixkty.mongodb.net"],
];

async function testTLS(ip, hostname) {
  return new Promise((resolve) => {
    console.log("\nTesting:", hostname);

    const socket = tls.connect({
      host: ip,
      port: 27017,
      servername: hostname,
      rejectUnauthorized: true,
    });

    let finished = false;

    function finish(message) {
      if (finished) return;
      finished = true;
      console.log(message);
      socket.destroy();
      resolve();
    }

    socket.setTimeout(10000);

    socket.on("secureConnect", () => {
      finish(
        "TLS SUCCESS: " +
        socket.getProtocol() +
        " | Certificate authorized: " +
        socket.authorized
      );
    });

    socket.on("timeout", () => {
      finish("TLS TIMEOUT");
    });

    socket.on("error", (error) => {
      finish("TLS ERROR: " + error.code + " - " + error.message);
    });
  });
}

(async () => {
  for (const [ip, hostname] of servers) {
    await testTLS(ip, hostname);
  }
})();
