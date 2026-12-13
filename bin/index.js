#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createHipstapasServer } from "../src/server.js";

serveStdio(createHipstapasServer);