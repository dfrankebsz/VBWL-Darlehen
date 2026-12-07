import {getStore} from '@netlify/blobs';
import {createHandler} from '../lib/server.mjs';
export default createHandler(()=>getStore({name:'finanzmission-v1',consistency:'strong'}));
