import db from '../config/database.js';

const fields = 'id, name AS nome, phone AS telefone';

export async function findAll() {
  const [rows] = await db.query(`SELECT ${fields} FROM contacts ORDER BY id`);
  return rows;
}

export async function findById(id) {
  const [rows] = await db.query(`SELECT ${fields} FROM contacts WHERE id = ?`, [id]);
  return rows[0];
}

export async function create(name, phone) {
  const [result] = await db.query('INSERT INTO contacts (name, phone) VALUES (?, ?)', [name, phone]);
  return findById(result.insertId);
}

export async function update(id, data) {
  await db.query('UPDATE contacts SET ? WHERE id = ?', [data, id]);
  return findById(id);
}

export async function remove(id) {
  const [result] = await db.query('DELETE FROM contacts WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
