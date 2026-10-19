// Mock dataset for QA and Automation Testing
export const MOCK_USERS = [
  { id: "USR-1001", name: "Sarah Connor", email: "sarah.c@cyberdyne.org", role: "Admin", status: "Active", department: "Security", lastActive: "2 mins ago" },
  { id: "USR-1002", name: "John Doe", email: "johndoe@example.com", role: "QA Lead", status: "Active", department: "Engineering", lastActive: "15 mins ago" },
  { id: "USR-1003", name: "Alice Zhang", email: "alice.z@devops.net", role: "Developer", status: "Pending", department: "Cloud Platform", lastActive: "1 hour ago" },
  { id: "USR-1004", name: "Michael Scott", email: "m.scott@dunder.com", role: "Manager", status: "Inactive", department: "Regional", lastActive: "2 days ago" },
  { id: "USR-1005", name: "Elena Rostova", email: "elena.r@fintech.io", role: "Automation Tester", status: "Active", department: "Quality Assurance", lastActive: "Just now" },
  { id: "USR-1006", name: "David Kim", email: "dkim@ai-labs.org", role: "Data Scientist", status: "Active", department: "Machine Learning", lastActive: "30 mins ago" },
  { id: "USR-1007", name: "Priya Sharma", email: "priya.s@cloudops.in", role: "Security Engineer", status: "Suspended", department: "InfoSec", lastActive: "5 days ago" },
  { id: "USR-1008", name: "Marcus Vance", email: "mvance@enterprise.co", role: "Developer", status: "Active", department: "Frontend", lastActive: "4 hours ago" },
  { id: "USR-1009", name: "Clara Oswald", email: "clara.o@timelords.uk", role: "Product Manager", status: "Active", department: "Product", lastActive: "1 day ago" },
  { id: "USR-1010", name: "Lucas Vance", email: "lucas.v@creative.studio", role: "UI Designer", status: "Pending", department: "Design", lastActive: "6 hours ago" },
  { id: "USR-1011", name: "Amina Yusuf", email: "amina.y@infra.global", role: "SRE", status: "Active", department: "Infrastructure", lastActive: "45 mins ago" },
  { id: "USR-1012", name: "Thomas Anderson", email: "neo@matrix.io", role: "Architect", status: "Active", department: "Core Architecture", lastActive: "Just now" },
  { id: "USR-1013", name: "Wanda Maximoff", email: "wanda@westview.gov", role: "QA Engineer", status: "Inactive", department: "Quality Assurance", lastActive: "1 week ago" },
  { id: "USR-1014", name: "Bruce Wayne", email: "bruce@wayneenterprises.com", role: "Admin", status: "Active", department: "Executive", lastActive: "3 hours ago" },
  { id: "USR-1015", name: "Haley Mills", email: "hmills@logistics.net", role: "Analyst", status: "Active", department: "Business Ops", lastActive: "12 mins ago" }
];

export const AUTOMATION_SNIPPETS = {
  playwright: {
    forms: `// Playwright Form Automation Test
test('should validate and submit registration', async ({ page }) => {
  await page.goto('/forms');
  
  // Fill inputs by test ID
  await page.fill('#username-input', 'automation_pro');
  await expect(page.locator('#username-status')).toContainText('Username is available');
  
  await page.fill('#email-input', 'tester@qa.com');
  await page.fill('#password-input', 'P@ssw0rd2026!');
  
  // Toggle Business Account to reveal dynamic fields
  await page.click('#account-type-business');
  await expect(page.locator('#tax-id-input')).toBeVisible();
  await page.fill('#tax-id-input', 'TAX-998822');
  
  // Accept terms and submit
  await page.check('#terms-checkbox');
  await page.click('#submit-form-btn');
  
  // Assert success toast appears
  await expect(page.locator('#form-submission-alert')).toBeVisible();
});`,
    tables: `// Playwright Dynamic Table Test
test('should filter and paginate table records', async ({ page }) => {
  await page.goto('/tables');
  
  // Search input filtering
  await page.fill('#table-search-input', 'Admin');
  await expect(page.locator('tbody tr')).toHaveCount(2);
  
  // Clear search and select all
  await page.fill('#table-search-input', '');
  await page.click('#select-all-checkbox');
  await expect(page.locator('#bulk-delete-btn')).toBeEnabled();
  
  // Test simulated network delay
  await page.click('#simulate-table-delay-btn');
  await expect(page.locator('#table-loading-skeleton')).toBeVisible();
  await expect(page.locator('#table-loading-skeleton')).toBeHidden({ timeout: 5000 });
});`,
    dialogs: `// Playwright Modals & Alerts Test
test('should handle native alerts and dynamic modals', async ({ page }) => {
  await page.goto('/dialogs');
  
  // Handle JS Confirm dialog
  page.on('dialog', async dialog => {
    expect(dialog.message()).toContain('Proceed with this action?');
    await dialog.accept();
  });
  await page.click('#trigger-js-confirm');
  await expect(page.locator('#confirm-result-display')).toHaveText('User confirmed: OK');
  
  // Delayed modal with auto-wait
  await page.click('#delayed-popup-btn');
  await expect(page.locator('#delayed-modal-content')).toBeVisible({ timeout: 6000 });
  await page.click('#close-delayed-modal-btn');
});`
  },
  cypress: {
    forms: `// Cypress Form Validation Spec
describe('Form Validation Suite', () => {
  it('fills multi-step form with conditional fields', () => {
    cy.visit('/forms');
    cy.get('#username-input').type('cypress_tester');
    cy.get('#username-status').should('contain', 'Username is available');
    
    cy.get('#email-input').type('qa@cypress.io');
    cy.get('#password-input').type('SecurePass123!');
    cy.get('#account-type-business').click();
    cy.get('#tax-id-input').should('be.visible').type('US-123456');
    
    cy.get('#terms-checkbox').check();
    cy.get('#submit-form-btn').click();
    cy.get('#form-submission-alert').should('be.visible');
  });
});`,
    tables: `// Cypress Dynamic Table Spec
describe('Data Grid Testing', () => {
  it('sorts and paginates through records', () => {
    cy.visit('/tables');
    cy.get('#table-search-input').type('Sarah');
    cy.get('tbody tr').should('have.length', 1);
    cy.get('#sort-name-btn').click();
    cy.get('#export-csv-btn').click();
  });
});`
  },
  selenium: {
    forms: `# Selenium Python Form Test
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
driver.get("http://localhost:5173/#/forms")

# Fill form
driver.find_element(By.ID, "username-input").send_keys("selenium_bot")
WebDriverWait(driver, 5).until(
    EC.text_to_be_present_in_element((By.ID, "username-status"), "available")
)

driver.find_element(By.ID, "email-input").send_keys("bot@selenium.dev")
driver.find_element(By.ID, "password-input").send_keys("SuperSecret99!")
driver.find_element(By.ID, "account-type-business").click()

tax_input = WebDriverWait(driver, 5).until(
    EC.visibility_of_element_located((By.ID, "tax-id-input"))
)
tax_input.send_keys("TAX-554433")

driver.find_element(By.ID, "terms-checkbox").click()
driver.find_element(By.ID, "submit-form-btn").click()

WebDriverWait(driver, 5).until(
    EC.visibility_of_element_located((By.ID, "form-submission-alert"))
)`
  }
};
