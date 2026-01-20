---
title: Installation
description: How to install and configure the CoreBase JS Client.
---

## Installation

Install the `corebase-js` package using your favorite package manager:

```bash
npm install corebase-js
```

## Initialization

Initialize the client with your project URL and API Key. You can find these details in your CoreBase project dashboard.

```javascript
import { createClient } from 'corebase-js';

const corebase = createClient('https://your-project-url.com', 'your-public-api-key');
```

## Configuration

It is recommended to store your API URL and Key in environment variables to keep them secure and easy to manage.

```javascript
// .env
VITE_COREBASE_URL=https://your-project-url.com
VITE_COREBASE_KEY=your-public-api-key
```

```javascript
// src/corebase.js
import { createClient } from 'corebase-js';

const url = import.meta.env.VITE_COREBASE_URL;
const key = import.meta.env.VITE_COREBASE_KEY;

export const corebase = createClient(url, key);
```
