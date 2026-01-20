# 🚀 Quick Start Guide - Testing di Postman

## Step 1: Pastikan Server Running ✅

```bash
npm run start:dev
```

Tunggu sampai Anda melihat:
```
[Nest] XXXX  - 20/01/2026, 13.03.18     LOG [NestApplication] Nest application successfully started
```

---

## Step 2: Import Postman Collection 📦

1. Buka **Postman**
2. Tekan **Ctrl + O** (atau Import button)
3. Pilih file: **POSTMAN_COLLECTION.json**
4. Klik **Import**
5. Collection \"Curhatin API Collection\" akan muncul di sidebar

---

## Step 3: Testing Flow 🧪

### Testing Flow Dasar (Data Dependency Order)

Ikuti order ini untuk avoid Foreign Key Errors:

#### 1️⃣ **Create User Terlebih Dahulu**

```
POST http://localhost:3000/user
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "08123456789",
  "password": "password123",
  "is_anonymous": false
}
```

**📌 Catat user_id dari response (misal: 1)**

---

#### 2️⃣ **Create Counselor** (gunakan user_id yang berbeda)

```
POST http://localhost:3000/counselor
Content-Type: application/json

{
  "user_id": 2,
  "license_number": "LIC123456",
  "specialization": "Anxiety Disorders",
  "bio": "Experienced counselor with 10 years",
  "rating_avg": 4.5,
  "availability_status": "available"
}
```

**📌 Catat counselor_id dari response (misal: 1)**

---

#### 3️⃣ **Create Session** (gunakan user_id dan counselor_id)

```
POST http://localhost:3000/session
Content-Type: application/json

{
  "user_id": 1,
  "counselor_id": 1,
  "type": "video_call",
  "scheduled_at": "2026-01-25T10:00:00Z",
  "status": "scheduled"
}
```

**📌 Catat session_id dari response (misal: 1)**

---

#### 4️⃣ **Create Message** (gunakan session_id dan user_id)

```
POST http://localhost:3000/messages
Content-Type: application/json

{
  "session_id": 1,
  "sender_user_id": 1,
  "content": "Hello counselor, I need help with anxiety",
  "encrypted_flag": true
}
```

---

#### 5️⃣ **Create Mood Entry**

```
POST http://localhost:3000/mood-entries
Content-Type: application/json

{
  "user_id": 1,
  "mood": 7
}
```

---

#### 6️⃣ **Create Questionnary**

```
POST http://localhost:3000/questionnaries
Content-Type: application/json

{
  "user_id": 1,
  "answers": "{\"q1\":\"yes\",\"q2\":\"no\",\"q3\":\"maybe\"}"
}
```

---

#### 7️⃣ **Create Counselor Note** (gunakan counselor_id dan session_id)

```
POST http://localhost:3000/counseler-notes
Content-Type: application/json

{
  "counselor_id": 1,
  "session_id": 1,
  "note_text": "Patient shows signs of improvement in anxiety management",
  "private_flag": true
}
```

---

#### 8️⃣ **Create Video Call** (gunakan session_id)

```
POST http://localhost:3000/video-calls
Content-Type: application/json

{
  "session_id": 1,
  "meeting_link": "https://meet.example.com/abc123",
  "duration": 3600,
  "recording_url": "https://recordings.example.com/rec123",
  "quality_notes": "HD quality, good connection"
}
```

---

#### 9️⃣ **Create Rating** (gunakan session_id, user_id, counselor_id)

```
POST http://localhost:3000/ratings
Content-Type: application/json

{
  "session_id": 1,
  "user_id": 1,
  "counselor_id": 1,
  "score": 5,
  "review": "Excellent counseling session, very helpful and professional"
}
```

---

#### 🔟 **Create Article**

```
POST http://localhost:3000/article
Content-Type: application/json

{
  "title": "Understanding Anxiety Disorders",
  "content": "This comprehensive guide explains the various anxiety disorders and coping strategies...",
  "author": "Dr. Jane Smith"
}
```

---

#### 1️⃣1️⃣ **Create Admin**

```
POST http://localhost:3000/admins
Content-Type: application/json

{
  "user_id": 3,
  "permission": "full_access"
}
```

---

## Step 4: Test GET Endpoints 📖

Setelah semua data tercreate, test GET endpoints:

```
GET http://localhost:3000/user
GET http://localhost:3000/user/1

GET http://localhost:3000/counselor
GET http://localhost:3000/counselor/1

GET http://localhost:3000/session
GET http://localhost:3000/session/1

GET http://localhost:3000/messages
GET http://localhost:3000/messages/1

GET http://localhost:3000/mood-entries
GET http://localhost:3000/mood-entries/1

GET http://localhost:3000/questionnaries
GET http://localhost:3000/questionnaries/1

GET http://localhost:3000/counseler-notes
GET http://localhost:3000/counseler-notes/1

GET http://localhost:3000/video-calls
GET http://localhost:3000/video-calls/1

GET http://localhost:3000/ratings
GET http://localhost:3000/ratings/1

GET http://localhost:3000/article
GET http://localhost:3000/article/1

GET http://localhost:3000/admins
GET http://localhost:3000/admins/1
```

---

## Step 5: Test UPDATE & DELETE 🔄

### Update Example:
```
PATCH http://localhost:3000/user/1
Content-Type: application/json

{
  "name": "John Updated",
  "phone": "08987654321"
}
```

### Delete Example:
```
DELETE http://localhost:3000/user/1
```

---

## 📋 Postman Tips & Tricks

### 1. Save Response untuk Reuse ID

Di Postman, setelah POST request successful:
- Lihat response di tab \"Body\"
- Catat ID yang di-generate database
- Gunakan ID tersebut di endpoint berikutnya

### 2. Gunakan Environment Variables (Optional)

```
1. Klik \"Environments\" (di sidebar)
2. Klik \"Create\"
3. Beri nama: \"Curhatin Local\"
4. Tambah variables:
   - base_url: http://localhost:3000
   - user_id: 1
   - counselor_id: 1
   - session_id: 1
```

Kemudian gunakan di request:
```
GET {{base_url}}/user/{{user_id}}
```

### 3. Automated Testing (Tests Tab)

Di tab \"Tests\", tambahkan:
```javascript
// Check status code is 200
pm.test(\"Status code is 200\", function () {
    pm.response.to.have.status(200);
});

// Save ID dari response
var jsonData = pm.response.json();
pm.environment.set(\"user_id\", jsonData.user_id);
```

---

## 🐛 Common Errors & Solutions

### Error: \"Cannot POST /user\"
- ❌ Server tidak running
- ✅ Solusi: Pastikan `npm run start:dev` berjalan

### Error: \"Invalid value for user_id\"
- ❌ user_id tidak valid atau tidak ada di database
- ✅ Solusi: Create User terlebih dahulu

### Error: \"ValidationError: \"
- ❌ Data tidak sesuai format yang diharapkan
- ✅ Solusi: Cek tipe data di documentation (string, integer, date, dll)

### Error: \"Unique constraint failed\"
- ❌ Email atau phone sudah tersimpan di database
- ✅ Solusi: Gunakan email/phone yang berbeda

### Error: \"Port 3000 already in use\"
- ❌ Ada process lain yang menggunakan port 3000
- ✅ Solusi: Cari port atau kill process:
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

---

## ✨ Expected Results

Setelah complete testing flow, Anda seharusnya:

- ✅ 1 User ter-create
- ✅ 1 Counselor ter-create
- ✅ 1 Session ter-create
- ✅ 1 Message ter-create
- ✅ 1 Mood Entry ter-create
- ✅ 1 Questionnary ter-create
- ✅ 1 Counselor Note ter-create
- ✅ 1 Video Call ter-create
- ✅ 1 Rating ter-create
- ✅ 1 Article ter-create
- ✅ 1 Admin ter-create

**Total: 11 test data yang successfully created, read, updated, dan deleted** ✅

---

## 📚 Resources

- **API Documentation**: `API_DOCUMENTATION.md`
- **Changes Summary**: `CHANGES_SUMMARY.md`
- **Postman Collection**: `POSTMAN_COLLECTION.json`

---

## 🎯 Next Steps

1. ✅ Import Postman Collection
2. ✅ Test semua endpoints sesuai flow
3. ✅ Verify semua CRUD operations bekerja
4. ✅ Document test results
5. ✅ Ready untuk production testing!

---

**Happy Testing! 🚀** 

Jika ada pertanyaan atau error, check `API_DOCUMENTATION.md` atau `CHANGES_SUMMARY.md` untuk details lengkap!
