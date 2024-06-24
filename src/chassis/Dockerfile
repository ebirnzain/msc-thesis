FROM node:18

WORKDIR /app

ARG service

COPY chassis/ .
COPY services/$service/package.json .

RUN npm install jsonmerge -g
RUN jsonmerge *.json > package_tmp.json
RUN cp package_tmp.json package.json
RUN npm install

COPY services/$service/ .
RUN mv package_tmp.json package.json

EXPOSE 80

ENV PORT=80

CMD ["npm", "start"]