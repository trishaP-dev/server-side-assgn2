function parseURL(url){
    let u = new URL(url);

    return {
        protocol:u.protocol,
        host:u.host,
        pathname:u.pathname,
        search:u.search
    };
}

console.log(parseURL("https://example.com/page?id=1"));