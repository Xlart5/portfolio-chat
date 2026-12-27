import { PROJECTS, SYSTEM, createTools } from './projects.js';

const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const route = document.querySelector('#route');
for (const project of PROJECTS) {
  const item = el('li');
  item.id = project.id;
  item.append(el('h3', project.title), el('p', `${project.role}. ${project.year}.`, 'role'), el('p', project.summary));
  item.append(el('p', project.status, 'status'));
  if (project.links.length) {
    const links = el('p', '', 'links');
    for (const [label, href] of project.links) {
      const link = el('a', label);
      link.href = href;
      links.append(link);
    }
    item.append(links);
  }
  route.append(item);
}

const chat = document.querySelector('aiconnect-chat');
chat.setAttribute('system', SYSTEM);

// Mark each project the model reads, and link it under the chat.
const sources = document.querySelector('#sources');
const read = new Set();
chat.tools = createTools((id) => {
  if (read.has(id)) return;
  read.add(id);
  document.getElementById(id).classList.add('read');
  const link = el('a', PROJECTS.find((p) => p.id === id).title);
  link.href = `#${id}`;
  sources.append(read.size === 1 ? 'Projects read: ' : ', ', link);
});
