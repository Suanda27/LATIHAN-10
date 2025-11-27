const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync(
  "$2b$10$4x/dlkXT9himUWVq9EA84efhtBlp45VkTFYvWbKJF7tEkb6nQeFlS",
  10
);
console.log(hash);