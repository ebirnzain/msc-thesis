FROM node:18

WORKDIR /app

ARG service

COPY chassis/ .
COPY services/$service/ .

RUN npm install jsonmerge -g
RUN jsonmerge *.json > package_tmp.json
RUN mv package_tmp.json package.json
RUN npm install

EXPOSE 80

ENV PORT=80

CMD ["npm", "start"]