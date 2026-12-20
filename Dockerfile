FROM nginx:stable-alpine
COPY index.html style.css demo.js lumovey.jpg mark.svg stars.svg manrope-*.woff2 manrope-license.txt /usr/share/nginx/html/
COPY phone/ /usr/share/nginx/html/phone/
COPY .well-known/ /usr/share/nginx/html/.well-known/
EXPOSE 80
