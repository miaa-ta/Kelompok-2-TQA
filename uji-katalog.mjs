import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { after, before, describe, test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';

const app = resolve(process.argv[2] ?? '.');
const helpers = await import(pathToFileURL(resolve(app, 'lib/utils/format.ts')));
const products = [
  { id: '1', name: 'Tenda QA', slug: 'tenda-qa', total_stock: 5, categories: { name: 'Tenda', slug: 'tenda' }, product_prices: [{ duration_days: 1, price: 50000 }] },
  { id: '2', name: 'Kompor QA', slug: 'kompor-qa', total_stock: 3, categories: { name: 'Masak', slug: 'masak' }, product_prices: [{ duration_days: 1, price: 25000 }] },
];
const tables = {
  categories: [{ id: '1', name: 'Tenda', slug: 'tenda' }, { id: '2', name: 'Masak', slug: 'masak' }],
  products,
  site_settings: [{ business_name: 'Pisangan Outdoor', whatsapp: '081234000000' }],
  rental_policies: [{ rules: '1. Bawa identitas' }],
};
const backend = createServer((request, response) => {
  const table = new URL(request.url, 'http://127.0.0.1').pathname.split('/').at(-1);
  const rows = tables[table];
  response.writeHead(rows ? 200 : 404, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(rows ?? { message: 'Unknown table' }));
});
let child;
let processOutput = '';
const base = 'http://127.0.0.1:3188';
before(async () => {
  await new Promise(resolveListen => backend.listen(0, '127.0.0.1', resolveListen));
  child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'dev', '--hostname', '127.0.0.1', '--port', '3188'], {
    cwd: app,
    env: { ...process.env, NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:' + backend.address().port, NEXT_PUBLIC_SUPABASE_ANON_KEY: 'local-qa-fixture' },
    windowsHide: true,
  });
  for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { processOutput += chunk; });
  for (let i = 0; i < 60; i++) {
    if (child.exitCode !== null) throw new Error(processOutput);
    if (processOutput.includes('Ready in')) return;
    await delay(250);
  }
  throw new Error(processOutput || 'Next.js tidak siap dalam 15 detik');
});
after(async () => {
  if (child?.pid && child.exitCode === null) {
    if (process.platform === 'win32') {
      spawn('taskkill.exe', ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' }).unref();
      await delay(500);
      child.stdout.destroy(); child.stderr.destroy(); child.unref();
    } else child.kill();
  }

  backend.close();
});

async function katalog(query = '') {
  const response = await fetch(base + '/katalog' + query, { signal: AbortSignal.timeout(25000) });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.doesNotMatch(html, /Katalog sementara belum bisa dimuat/);
  return html;
}

test('UT-01 normalisasi tiga format nomor', () => {
  for (const number of ['081234000000', '+62 812-3400-0000', '81234000000']) {
    assert.equal(helpers.normalizePhone(number), '6281234000000');
  }
});
test('UT-02 parameter pesan WhatsApp terurai utuh', () => {
  const message = 'Sewa tenda & kompor?';
  const url = new URL(helpers.waLink('081234000000', message));
  assert.equal(url.hostname, 'wa.me');
  assert.equal(url.searchParams.get('text'), message);
  assert.equal(helpers.waLink(null, message), null);
});
for (const [id, max, visible] of [['BB-01', 49999, false], ['BB-02', 50000, true], ['BB-03', 50001, true]]) {
  test(id + ' batas harga Rp' + max, async () => {
    const html = await katalog('?maks=' + max);
    assert.equal(html.includes('Tenda QA'), visible);
    assert.match(html, /Kompor QA/);
  });
}
test('BB-04 pencarian mengabaikan kapitalisasi dan spasi tepi', async () => {
  const html = await katalog('?q=%20TeNdA%20');
  assert.match(html, /Tenda QA/);
  assert.doesNotMatch(html, /Kompor QA/);
});
test('INT-01 kategori dan tautan pesan produk dari fixture', async () => {
  const html = await katalog('?kategori=tenda');
  assert.match(html, /Tenda QA/);
  assert.doesNotMatch(html, /Kompor QA/);
  const href = html.match(/href="(https:\/\/wa\.me\/6281234000000\?text=[^"]+)"/)?.[1];
  assert.ok(href);
  assert.match(new URL(href).searchParams.get('text'), /mau sewa Tenda QA\./);
});





if (process.argv.includes('--selenium')) {
  const { Builder, By } = await import('selenium-webdriver');
  const edge = await import('selenium-webdriver/edge.js');
  describe('Selenium Edge', () => {
    let driver;
    before(async () => {
      const options = new edge.Options().addArguments('--headless=new', '--window-size=1440,1000');
      const builder = new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options);
      if (process.env.QA_EDGE_DRIVER) {
        builder.setEdgeService(new edge.ServiceBuilder(process.env.QA_EDGE_DRIVER));
      }
      driver = await builder.build();
      await driver.manage().setTimeouts({ pageLoad: 60000 });
    });
    after(async () => { await driver?.quit(); });
    for (const [id, query, tenda, kompor] of [
      ['BB-01', 'maks=49999', false, true],
      ['BB-02', 'maks=50000', true, true],
      ['BB-03', 'maks=50001', true, true],
      ['BB-04', 'q=%20TeNdA%20', true, false],
      ['INT-01', 'kategori=tenda', true, false],
    ]) {
      test(id + ' ' + query, async () => {
        await driver.get(base + '/katalog?' + query);
        const body = await driver.findElement(By.css('body'));
        await driver.wait(async () => (await body.getText()).includes(tenda ? 'Tenda QA' : 'Kompor QA'), 10000);
        const text = await body.getText();
        assert.equal(text.includes('Tenda QA'), tenda, text);
        assert.equal(text.includes('Kompor QA'), kompor, text);
        if (id === 'INT-01') {
          const links = await driver.findElements(By.css('a[href^="https://wa.me/6281234000000?"]'));
          const urls = await Promise.all(links.map(link => link.getAttribute('href')));
          assert.ok(urls.some(url => new URL(url).searchParams.get('text')?.includes('mau sewa Tenda QA.')));
        }
      });
    }
  });
}
