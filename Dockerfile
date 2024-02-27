FROM thangphuocnguyen/opencv4nodejs-alpine

WORKDIR /app

COPY ./package.json /app/package.json
RUN npm install -g nodemon && npm install

COPY ./src /app/src

CMD ["nodemon", "-L", "--exec", "ts-node", "./src/index.ts"]
