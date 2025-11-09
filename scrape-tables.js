const { chromium } = require('playwright');

// The 9 seed links - replace these with actual URLs provided
const URLS = [
  'https://sanand0.github.io/tdsdata/js_table/?seed=26',
  'https://sanand0.github.io/tdsdata/js_table/?seed=27',
  'https://sanand0.github.io/tdsdata/js_table/?seed=28',
  'https://sanand0.github.io/tdsdata/js_table/?seed=29',
  'https://sanand0.github.io/tdsdata/js_table/?seed=30',
  'https://sanand0.github.io/tdsdata/js_table/?seed=31',
  'https://sanand0.github.io/tdsdata/js_table/?seed=32',
  'https://sanand0.github.io/tdsdata/js_table/?seed=33',
  'https://sanand0.github.io/tdsdata/js_table/?seed=34',
  'https://sanand0.github.io/tdsdata/js_table/?seed=35',
];

async function scrapeAndSumTables() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  let grandTotal = 0;
  
  for (const url of URLS) {
    console.log(`\nScraping: ${url}`);
    
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      
      // Extract all numbers from all tables on the page
      const pageTotal = await page.evaluate(() => {
        const tables = document.querySelectorAll('table');
        let sum = 0;
        
        tables.forEach(table => {
          const cells = table.querySelectorAll('td, th');
          cells.forEach(cell => {
            const text = cell.textContent.trim();
            // Extract all numbers from the cell (handles various formats)
            const numbers = text.match(/-?\d+\.?\d*/g);
            if (numbers) {
              numbers.forEach(numStr => {
                const num = parseFloat(numStr);
                if (!isNaN(num)) {
                  sum += num;
                }
              });
            }
          });
        });
        
        return sum;
      });
      
      console.log(`Sum from ${url}: ${pageTotal}`);
      grandTotal += pageTotal;
      
    } catch (error) {
      console.error(`Error scraping ${url}:`, error.message);
    }
  }
  
  await browser.close();
  
  console.log('\n' + '='.repeat(50));
  console.log(`GRAND TOTAL OF ALL NUMBERS: ${grandTotal}`);
  console.log('='.repeat(50) + '\n');
  
  return grandTotal;
}

scrapeAndSumTables().catch(console.error);
