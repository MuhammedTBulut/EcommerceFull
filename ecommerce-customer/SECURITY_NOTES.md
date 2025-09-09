# Security Notes

Bu dosya müşteri arayüzü güvenlik uygulamalarını özetler.

## Uygulanan Önlemler
- HTTP Security Headers: X-Frame-Options, X-Content-Type-Options, Referrer-Policy, X-XSS-Protection (middleware)
- JWT Token localStorage (ileride HttpOnly cookie tercih edilebilir)
- React Query cache clear on logout
- Rol bazlı erişime uygun store (role field)
- Rate limiting backend tarafında varsayılmış (doğrulayın)

## Önerilen İyileştirmeler
1. Auth token için HttpOnly + Secure cookie (XSS riskini azaltır)
2. CSRF koruması (SameSite=strict + CSRF token)
3. İçerik güvenliği politikası (CSP) ekleyin
4. Input sanitization (yorumlar, destek talepleri)
5. Şifre sıfırlama akışı audit
6. 2FA / Email doğrulama

## İzleme
- Failed login sayısı -> lockout eşiği
- Admin endpoint erişimleri -> audit log

## TODO
- /lib/api.ts içindeki request hata mesajlarında kullanıcıya özel detayları maskeleme
- Ürün yorumlarında link / script filtreleme
