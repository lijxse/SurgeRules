// Surge http-request, full-header-mode=true. No request body or external calls.
// The same endpoint serves other placements. Only POST + pit 553 is splash.
// Observed empty result: https://github.com/zjsunsun1-eng/loon-/tree/8479c6c88ea276d24be77c285f244a716ed0a962/development/case-studies/cainiao-hot-start-2026-12-24
function isSplash(request) {
    if (request.method !== "POST" ||
        !/^https:\/\/netflow-mtop\.cainiao\.com(?::443)?\/gw\/mtop\.cainiao\.guoguo\.nbnetflow\.ads\.show\.cn\/1\.0\/?(?:\?|$)/.test(request.url)) {
        return false;
    }
    const headers = request.headers;
    if (!Array.isArray(headers)) return false;
    const pits = headers.filter(h => h && typeof h.field === "string" &&
        h.field.toLowerCase() === "nbnetflow-pit");
    return pits.length === 1 && pits[0].value === "553";
}

if (isSplash($request)) {
    $done({
        response: {
            status: 200,
            headers: {"Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store"},
            body: JSON.stringify({
                api: "mtop.cainiao.guoguo.nbnetflow.ads.show.cn",
                data: {result: []},
                ret: ["SUCCESS::调用成功"],
                v: "1.0"
            })
        }
    });
} else {
    $done({});
}
