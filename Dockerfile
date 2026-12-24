FROM debian:12-slim
ARG TARGETARCH
ARG OSSIFY_DOWNLOAD=https://github.com/3arnv/ossify-site/releases/latest/download
RUN set -eu; \
    apt-get update; apt-get install -y --no-install-recommends ca-certificates curl; rm -rf /var/lib/apt/lists/*; \
    case "${TARGETARCH:-$(dpkg --print-architecture)}" in amd64) cpu=x64 ;; arm64) cpu=arm64 ;; *) echo "not supported"; exit 1 ;; esac; \
    name="ossify-linux-$cpu.tar.gz"; cd /tmp; \
    curl -fsSL --retry 3 "$OSSIFY_DOWNLOAD/$name" -o "$name"; \
    curl -fsSL --retry 3 "$OSSIFY_DOWNLOAD/SHA256SUMS" -o sums; \
    grep " $name\$" sums | sha256sum -c -; \
    tar -xzf "$name" -C /opt; rm "$name" sums; \
    ln -s /opt/ossify/ossify /usr/local/bin/ossify; \
    mkdir /data; chown 10001:10001 /data; chmod 1777 /data
ENV HOME=/data
WORKDIR /data
VOLUME /data
USER 10001:10001
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s CMD curl -fsS http://127.0.0.1:8787/health || exit 1
ENTRYPOINT ["ossify"]
CMD ["serve", "--host", "0.0.0.0"]
