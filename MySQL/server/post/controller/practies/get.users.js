import { pool } from '../../connect/pg.js';

pool.query(
            `
            id  serial PRIMARY KEY
            name VARCHAR(20) NOT NULL REQUIRED
            age INSERT(1,2) not null
            name  VARCHAR(20) DEAFULT 'status'
            status VARCHAR(10) deafult 'false'
            COUNT INTEGER DEAFUT 0
            ARRAY TEXT[]

              name VARCHAR(20) vs CHAR(20)
              age INT() vs INTRER VS DECIMAL 

              outbox (status INC('PENDING' ,'COMPLETE'))



            `
)
