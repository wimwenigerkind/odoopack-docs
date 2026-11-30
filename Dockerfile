FROM oven/bun:1.4.5-alpine AS build

WORKDIR /src

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

RUN bun run build

FROM caddy:2.11.9 AS caddy

RUN mkdir -p /out/bin /out/config /out/data \
    && cp /usr/bin/caddy /out/bin/caddy

# Only the binary, the configuration and the pages: no shell and no package
# manager for anything to use.
FROM scratch

COPY --from=caddy /out/bin/caddy /caddy
COPY --from=caddy --chown=65534:65534 /out/config /var/lib/caddy/config
COPY --from=caddy --chown=65534:65534 /out/data /var/lib/caddy/data
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /src/dist /srv

ENV XDG_CONFIG_HOME=/var/lib/caddy/config
ENV XDG_DATA_HOME=/var/lib/caddy/data

USER 65534:65534

EXPOSE 8080

ENTRYPOINT ["/caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
