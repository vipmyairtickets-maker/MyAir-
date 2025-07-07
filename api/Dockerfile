FROM node:20

# Робоча директорія в контейнері
WORKDIR /app

# Копіюємо package.json + lock файли та встановлюємо залежності
COPY package*.json ./
RUN npm install

# Копіюємо весь код API (у тому числі Prisma-схему)
COPY . .

# Якщо ти вже згенерував Prisma Client локально — копіюємо
# (якщо немає `npx prisma generate` у контейнері)
COPY ./generated ./generated

# Відкриваємо порт
EXPOSE 3000

# Запускаємо додаток
CMD ["npm", "run", "dev"]
