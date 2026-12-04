import { getStore } from '@netlify/blobs';
import { handlerFor } from '../../lib/service.mjs';
export default async (req,context)=>handlerFor(getStore({name:'kredit-campus-v1',consistency:'strong',region:'eu-central-1'}),process.env)(req,context);
