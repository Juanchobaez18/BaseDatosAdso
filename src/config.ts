/*
sirve para leer las variables de entorno (.env) y exportarlas para que puedan ser usadas en otras partes de la aplicacion
ponerlas disponibles en todo el proyecto de NestJS ordenados y seguros
*/
import { registerAs } from '@nestjs/config';

export default registerAs('config', () => {
  return {
    database: {
      name: process.env.POSTGRES_DB,
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      host: process.env.POSTGRES_HOST,
    },
  };
});
