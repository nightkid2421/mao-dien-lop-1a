import {createStore} from './store.js';
import {createApp} from './app.js';
const store=await createStore();
const server=createApp(store).listen(Number(process.env.PORT||3001),'0.0.0.0',()=>console.log('Classroom API: http://localhost:'+(process.env.PORT||3001)));
async function shutdown(){server.close();await store.close();process.exit(0);}
process.on('SIGINT',shutdown);process.on('SIGTERM',shutdown);
