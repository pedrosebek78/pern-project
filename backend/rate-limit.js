const requests = new Map();
const minInterval = process.env.MIN_INTERVAL_REQ
const reqLimit = process.env.REQ_PER_INTERVAL

export function rateLimiter(req, res, next) {
    const ip = req.socket.remoteAddress;
    const now = Date.now();

    if(!requests.has(ip)) {
        requests.set(ip, {count : 1, startTime : now});
        return next();
    }

    const data = requests.get(ip);

    if(now - data.startTime > minInterval) {
        data.count = 1;
        data.startTime = now;
        return next();
    }

    data.count++;

    if(data.count > reqLimit) {
        res
            .status(429)
            .send('Too many requests. Try again later');
    } else {
        next();
    }
}