import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://reqres.in/api';

test.describe('ReqRes API Testing - GET /users', () => {
  
  test('API válasz státuszkódja 200 OK', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    expect(response.status()).toBe(200);
  });

  test('API válasz tartalmazza a kötelező mezőket és helyes struktúrájú', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    const data = await response.json();
    
    // Ellenőrzés: válasz tartalmazza a fő objektumokat
    expect(data).toHaveProperty('page');
    expect(data).toHaveProperty('per_page');
    expect(data).toHaveProperty('total');
    expect(data).toHaveProperty('total_pages');
    expect(data).toHaveProperty('data');
    expect(data).toHaveProperty('support');
    
    // Ellenőrzés: data tömb nem üres
    expect(Array.isArray(data.data)).toBe(true);
    expect(data.data.length).toBeGreaterThan(0);
    
    // Ellenőrzés: első user objektum struktúrája
    const firstUser = data.data[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('email');
    expect(firstUser).toHaveProperty('first_name');
    expect(firstUser).toHaveProperty('last_name');
    expect(firstUser).toHaveProperty('avatar');
    
    // Típus ellenőrzések
    expect(typeof firstUser.id).toBe('number');
    expect(typeof firstUser.email).toBe('string');
    expect(typeof firstUser.first_name).toBe('string');
    expect(typeof firstUser.last_name).toBe('string');
    expect(typeof firstUser.avatar).toBe('string');
  });

  test('Email címek formátuma valid', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    const data = await response.json();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    data.data.forEach((user: any) => {
      expect(emailRegex.test(user.email)).toBe(true);
    });
  });

  test('Avatar URL-ek elérhetők és valid formátumúak', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    const data = await response.json();
    
    const urlRegex = /^https?:\/\/.+/;
    
    data.data.forEach((user: any) => {
      expect(urlRegex.test(user.avatar)).toBe(true);
    });
    
    // Ellenőrzés: első avatar URL ténylegesen elérhető
    const firstAvatarUrl = data.data[0].avatar;
    const avatarResponse = await request.get(firstAvatarUrl);
    expect(avatarResponse.status()).toBe(200);
  });

  test('Pagination működik - különböző oldalak lekérése', async ({ request }) => {
    const page1Response = await request.get(`${API_BASE_URL}/users?page=1`);
    const page2Response = await request.get(`${API_BASE_URL}/users?page=2`);
    
    const page1Data = await page1Response.json();
    const page2Data = await page2Response.json();
    
    // Ellenőrzés: mindkét oldal sikeres
    expect(page1Response.status()).toBe(200);
    expect(page2Response.status()).toBe(200);
    
    // Ellenőrzés: különböző oldalszámok
    expect(page1Data.page).toBe(1);
    expect(page2Data.page).toBe(2);
    
    // Ellenőrzés: különböző user ID-k
    const page1FirstUserId = page1Data.data[0].id;
    const page2FirstUserId = page2Data.data[0].id;
    expect(page1FirstUserId).not.toBe(page2FirstUserId);
  });

  test('Response time elfogadható (< 2000ms)', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(`${API_BASE_URL}/users`);
    const endTime = Date.now();
    
    const responseTime = endTime - startTime;
    
    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(2000);
  });

  test('Content-Type header helyes', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');
  });

  test('User ID-k egyediek és növekvő sorrendben vannak', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/users`);
    const data = await response.json();
    
    const userIds = data.data.map((user: any) => user.id);
    const uniqueIds = new Set(userIds);
    
    // Ellenőrzés: minden ID egyedi
    expect(uniqueIds.size).toBe(userIds.length);
    
    // Ellenőrzés: ID-k növekvő sorrendben
    for (let i = 1; i < userIds.length; i++) {
      expect(userIds[i]).toBeGreaterThan(userIds[i - 1]);
    }
  });
});
