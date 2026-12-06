FROM nginx:1.27-alpine

COPY index.html /usr/share/nginx/html/index.html
COPY assets /usr/share/nginx/html/assets
COPY env.js /usr/share/nginx/html/env.js
# Skrip di /docker-entrypoint.d dijalankan otomatis saat container start (menimpa env.js dari variabel lingkungan)
COPY docker/40-env.sh /docker-entrypoint.d/40-env.sh
RUN chmod +x /docker-entrypoint.d/40-env.sh

ENV SIGAP_API_BASE=http://localhost:8000
EXPOSE 80
