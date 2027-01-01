FROM nginx:1.31-alpine

COPY *.html *.css *.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
