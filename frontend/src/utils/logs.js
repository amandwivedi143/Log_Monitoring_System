export function parseSuspiciousLogs(responseData) {
  const raw = JSON.parse(responseData.logs);
  const results = raw?.data?.result || [];
  const logs = [];
  const servers = new Set();

  results.forEach((stream) => {
    stream.values.forEach((value) => logs.push(value[1]));

    if (stream.stream?.host) {
      servers.add(stream.stream.host);
    } else if (stream.stream?.filename) {
      servers.add(stream.stream.filename);
    }
  });

  return {
    logs,
    serverCount: servers.size,
  };
}
