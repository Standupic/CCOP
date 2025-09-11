FROM docker.repo-ci.sfera.inno.local/ccop-docker-snapshot/tsam-nginx:ver-5.5.9-1

COPY ./dist/ /opt/app-root/src
COPY entrypoint.sh /opt/app-root/entrypoint.sh
COPY node.conf /app/nginx/conf/conf.d/node.conf

USER 0
RUN sed -i 's/\r$//' /opt/app-root/entrypoint.sh && \
    chmod +x /opt/app-root/entrypoint.sh

ENTRYPOINT ["/bin/bash","-c","/opt/app-root/entrypoint.sh"]
