const config = {
  server: {
    port: 3000,
    hostname: "127.0.0.1",
  },
  db: {
    host: "127.0.0.1",
    user: "root",
    port: 3306,
    password: "newnew", // boohoo cleartext password watchu gon do abt it
    database: "ingatlan",
    connectionTimeout: 15,
    connectionLimit: 10,
    queueLimit: 15,
  },
  queryoptions: {
    supportBigNumbers: true,
    bigNumberStrings: true,
  },
};

export default config;
