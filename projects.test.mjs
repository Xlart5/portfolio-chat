import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SYSTEM, createTools } from './projects.js';

test('the list gives the model every project with its details and status', async () => {
  const list = JSON.parse(await createTools().callTool('list_projects', {}));
  assert.equal(list.length, PROJECTS.length);
  assert.ok(list.every((p) => p.status && p.details.length));
});
test('the instructions hold the contact address', () => {
  assert.match(SYSTEM, /brayanterceros@gmail\.com/);
});
test('reading a project reports it to the page and keeps its status', async () => {
  const read = [];
  const tools = createTools((id) => read.push(id));
  const project = JSON.parse(await tools.callTool('read_project', { id: 'electoral-kits' }));
  assert.match(project.status, /Not in production/);
  assert.deepEqual(read, ['electoral-kits']);
});
test('an unknown project or tool is an error', async () => {
  const tools = createTools();
  await assert.rejects(tools.callTool('read_project', { id: 'nope' }));
  await assert.rejects(tools.callTool('delete_all', {}));
});
