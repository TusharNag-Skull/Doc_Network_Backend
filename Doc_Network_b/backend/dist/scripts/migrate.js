import { sequelize } from '../db/sequelize.js';
async function run() {
    try {
        await sequelize.sync({ alter: true });
        // eslint-disable-next-line no-console
        console.log('Database synced');
        process.exit(0);
    }
    catch (err) {
        // eslint-disable-next-line no-console
        console.error(err);
        process.exit(1);
    }
}
run();
