CREATE DATABASE auth_service;
CREATE DATABASE admin_service;
CREATE DATABASE chat_service;
CREATE DATABASE utils_service;
CREATE DATABASE jobs_service;

\connect auth_service;
CREATE SCHEMA IF NOT EXISTS auth;

\connect admin_service;
CREATE SCHEMA IF NOT EXISTS admin;

\connect chat_service;
CREATE SCHEMA IF NOT EXISTS chat;

\connect utils_service;
CREATE SCHEMA IF NOT EXISTS utils;

\connect jobs_service;
CREATE SCHEMA IF NOT EXISTS jobs;


