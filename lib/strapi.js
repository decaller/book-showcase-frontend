// lib/strapi.js
import { strapi } from '@strapi/client';

const client = strapi({
  baseURL: process.env.STRAPI_API_URL+'/api',
  auth: process.env.STRAPI_API_TOKEN,
});

export default client;

export const STRAPI_URL = process.env.STRAPI_API_URL || "http://127.0.0.1:1337";