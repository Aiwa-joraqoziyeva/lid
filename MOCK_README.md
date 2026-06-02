# Mock ulanish tayyor

Papka ichiga quyidagilar qo'shildi:

- mock/__data__/leads.json
- mock/api.js
- mock/db.js

Ishlatish:

import { mockApi } from './mock/api';

const data = await mockApi.getLeads();
console.log(data);
