import * as Contact from '../models/contactModel.js';
import { validateName, validatePhone } from '../validators/contactValidator.js';

function formatName(name) {
  return name.trim().replace(/\s+/g, ' ');
}

export async function list(req, res) {
  const contacts = await Contact.findAll();
  res.status(200).json(contacts);
}

export async function create(req, res) {
  const { nome, telefone } = req.body ?? {};
  const errors = [validateName(nome), validatePhone(telefone)].filter(Boolean);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const contact = await Contact.create(formatName(nome), telefone.trim());
  res.status(201).json(contact);
}

export async function update(req, res) {
  const { id } = req.params;
  const { nome, telefone } = req.body ?? {};

  if (nome === undefined && telefone === undefined) {
    return res.status(400).json({ errors: ['Send nome or telefone to update'] });
  }

  const errors = [
    nome !== undefined && validateName(nome),
    telefone !== undefined && validatePhone(telefone),
  ].filter(Boolean);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  if (!(await Contact.findById(id))) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  const data = {};

  if (nome !== undefined) {
    data.name = formatName(nome);
  }

  if (telefone !== undefined) {
    data.phone = telefone.trim();
  }

  const contact = await Contact.update(id, data);
  res.status(200).json(contact);
}

export async function remove(req, res) {
  const deleted = await Contact.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  res.status(204).send();
}
