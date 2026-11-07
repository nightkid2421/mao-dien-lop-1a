import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
let initialized;
export default async function handler(req,res){
 try{initialized??=createStore().then(createApp).catch(error=>{initialized=undefined;throw error;});return (await initialized)(req,res);}
 catch{res.status(503).json({message:'Chưa kết nối được cơ sở dữ liệu. Quản trị viên cần kiểm tra DATABASE_URL.'});}
}
