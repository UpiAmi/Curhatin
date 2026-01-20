# Curhatin API Documentation & Testing Guide

## 📋 Daftar DTO yang Telah Dibuat

### 1. User DTO ✅
- **CreateUserDto**: `name`, `email`, `phone`, `password`, `is_anonymous`
- **UpdateUserDto**: Extends CreateUserDto (semua field opsional)

### 2. Admin DTO ✅
- **CreateAdminDto**: `user_id`, `permission`
- **UpdateAdminDto**: Extends CreateAdminDto (semua field opsional)

### 3. Article DTO ✅
- **CreateArticleDto**: `title`, `content`, `author`
- **UpdateArticleDto**: Extends CreateArticleDto (semua field opsional)

### 4. Counselor DTO ✅
- **CreateCounselorDto**: `user_id`, `license_number`, `specialization`, `bio`, `rating_avg`, `availability_status`
- **UpdateCounselorDto**: Extends CreateCounselorDto (semua field opsional)

### 5. Session DTO ✅
- **CreateSessionDto**: `user_id`, `counselor_id`, `type`, `scheduled_at`, `started_at`, `ended_at`, `status`
- **UpdateSessionDto**: Extends CreateSessionDto (semua field opsional)

### 6. Message DTO ✅
- **CreateMessageDto**: `session_id`, `sender_user_id`, `content`, `encrypted_flag`
- **UpdateMessageDto**: Extends CreateMessageDto (semua field opsional)

### 7. Mood Entry DTO ✅
- **CreateMoodEntryDto**: `user_id`, `mood` (1-10)
- **UpdateMoodEntryDto**: Extends CreateMoodEntryDto (semua field opsional)

### 8. Questionnary DTO ✅
- **CreateQuestionnaryDto**: `user_id`, `answers` (JSON string)
- **UpdateQuestionnaryDto**: Extends CreateQuestionnaryDto (semua field opsional)

### 9. Counselor Note DTO ✅
- **CreateCounselerNoteDto**: `counselor_id`, `session_id`, `note_text`, `private_flag`
- **UpdateCounselerNoteDto**: Extends CreateCounselerNoteDto (semua field opsional)

### 10. Video Call DTO ✅
- **CreateVideoCallDto**: `session_id`, `meeting_link`, `duration`, `recording_url`, `quality_notes`
- **UpdateVideoCallDto**: Extends CreateVideoCallDto (semua field opsional)

### 11. Rating DTO ✅
- **CreateRatingDto**: `session_id`, `user_id`, `counselor_id`, `score`, `review`
- **UpdateRatingDto**: Extends CreateRatingDto (semua field opsional)

---

## 🔌 API Endpoints

Semua endpoint mengikuti pola RESTful standar:

### Base URL
```
http://localhost:3000
```

### User Endpoints
- `POST /user` - Create new user
- `GET /user` - Get all users
- `GET /user/:id` - Get user by ID
- `PATCH /user/:id` - Update user
- `DELETE /user/:id` - Delete user

### Admin Endpoints
- `POST /admins` - Create new admin
- `GET /admins` - Get all admins
- `GET /admins/:id` - Get admin by ID
- `PATCH /admins/:id` - Update admin
- `DELETE /admins/:id` - Delete admin

### Article Endpoints
- `POST /article` - Create new article
- `GET /article` - Get all articles
- `GET /article/:id` - Get article by ID
- `PATCH /article/:id` - Update article
- `DELETE /article/:id` - Delete article

### Counselor Endpoints
- `POST /counselor` - Create new counselor
- `GET /counselor` - Get all counselors
- `GET /counselor/:id` - Get counselor by ID
- `PATCH /counselor/:id` - Update counselor
- `DELETE /counselor/:id` - Delete counselor

### Session Endpoints
- `POST /session` - Create new session
- `GET /session` - Get all sessions
- `GET /session/:id` - Get session by ID
- `PATCH /session/:id` - Update session
- `DELETE /session/:id` - Delete session

### Message Endpoints
- `POST /messages` - Create new message
- `GET /messages` - Get all messages
- `GET /messages/:id` - Get message by ID
- `PATCH /messages/:id` - Update message
- `DELETE /messages/:id` - Delete message

### Mood Entry Endpoints
- `POST /mood-entries` - Create new mood entry
- `GET /mood-entries` - Get all mood entries
- `GET /mood-entries/:id` - Get mood entry by ID
- `PATCH /mood-entries/:id` - Update mood entry
- `DELETE /mood-entries/:id` - Delete mood entry

### Questionnary Endpoints
- `POST /questionnaries` - Create new questionnary
- `GET /questionnaries` - Get all questionnaries
- `GET /questionnaries/:id` - Get questionnary by ID
- `PATCH /questionnaries/:id` - Update questionnary
- `DELETE /questionnaries/:id` - Delete questionnary

### Counselor Note Endpoints
- `POST /counseler-notes` - Create new counselor note
- `GET /counseler-notes` - Get all counselor notes
- `GET /counseler-notes/:id` - Get counselor note by ID
- `PATCH /counseler-notes/:id` - Update counselor note
- `DELETE /counseler-notes/:id` - Delete counselor note

### Video Call Endpoints
- `POST /video-calls` - Create new video call
- `GET /video-calls` - Get all video calls
- `GET /video-calls/:id` - Get video call by ID
- `PATCH /video-calls/:id` - Update video call
- `DELETE /video-calls/:id` - Delete video call

### Rating Endpoints
- `POST /ratings` - Create new rating
- `GET /ratings` - Get all ratings
- `GET /ratings/:id` - Get rating by ID
- `PATCH /ratings/:id` - Update rating
- `DELETE /ratings/:id` - Delete rating

---

## 🚀 Menggunakan Postman

### Import Collection
1. Buka Postman
2. Klik \"Import\" (Ctrl+O)
3. Pilih file `POSTMAN_COLLECTION.json` di project root
4. Klik \"Import\"
5. Semua endpoint akan tersedia di sidebar

### Testing Flow Rekomendasi

#### 1. Create User
```
POST /user
Content-Type: application/json

{
  \"name\": \"John Doe\",
  \"email\": \"john@example.com\",
  \"phone\": \"08123456789\",
  \"password\": \"password123\",
  \"is_anonymous\": false
}
```
Response akan memberikan `user_id` (catat nilainya untuk testing berikutnya)

#### 2. Create Counselor (gunakan user_id dari step 1)
```
POST /counselor
Content-Type: application/json

{
  \"user_id\": 2,
  \"license_number\": \"LIC123456\",
  \"specialization\": \"Anxiety Disorders\",
  \"bio\": \"Experienced counselor\",
  \"rating_avg\": 4.5,
  \"availability_status\": \"available\"
}
```

#### 3. Create Session
```
POST /session
Content-Type: application/json

{
  \"user_id\": 1,
  \"counselor_id\": 1,
  \"type\": \"video_call\",
  \"scheduled_at\": \"2026-01-25T10:00:00Z\",
  \"status\": \"scheduled\"
}
```

#### 4. Create Message
```
POST /messages
Content-Type: application/json

{
  \"session_id\": 1,
  \"sender_user_id\": 1,
  \"content\": \"Hello, I need help\",
  \"encrypted_flag\": true
}
```

#### 5. Create Rating
```
POST /ratings
Content-Type: application/json

{
  \"session_id\": 1,
  \"user_id\": 1,
  \"counselor_id\": 1,
  \"score\": 5,
  \"review\": \"Excellent session\"
}
```

---

## ✅ Validasi Data

### Validasi yang Diimplementasikan

#### User
- `name`: String (required)
- `email`: Email format (required, unique)
- `phone`: String (required, unique)
- `password`: String (required)
- `is_anonymous`: Boolean (optional)

#### Admin
- `user_id`: Integer (required)
- `permission`: String (required)

#### Article
- `title`: String (required)
- `content`: String (required)
- `author`: String (required)

#### Counselor
- `user_id`: Integer (required, unique)
- `license_number`: String (required)
- `specialization`: String (required)
- `bio`: String (required)
- `rating_avg`: Number (optional)
- `availability_status`: String (required)

#### Session
- `user_id`: Integer (required)
- `counselor_id`: Integer (required)
- `type`: String (required)
- `scheduled_at`: DateTime (required)
- `started_at`: DateTime (optional)
- `ended_at`: DateTime (optional)
- `status`: String (required)

#### Message
- `session_id`: Integer (required)
- `sender_user_id`: Integer (required)
- `content`: String (required)
- `encrypted_flag`: Boolean (optional)

#### Mood Entry
- `user_id`: Integer (required)
- `mood`: Integer 1-10 (required)

#### Questionnary
- `user_id`: Integer (required)
- `answers`: String (required)

#### Counselor Note
- `counselor_id`: Integer (required)
- `session_id`: Integer (required)
- `note_text`: String (required)
- `private_flag`: Boolean (optional)

#### Video Call
- `session_id`: Integer (required)
- `meeting_link`: String (required)
- `duration`: Integer (required)
- `recording_url`: String (optional)
- `quality_notes`: String (optional)

#### Rating
- `session_id`: Integer (required)
- `user_id`: Integer (required)
- `counselor_id`: Integer (required)
- `score`: Integer (required)
- `review`: String (optional)

---

## 🔧 Struktur File

```
src/
├── user/
│   ├── dto/
│   │   ├── create-user.dto.ts ✅
│   │   └── update-user.dto.ts ✅
│   ├── user.service.ts (dengan PrismaService) ✅
│   ├── user.controller.ts ✅
│   ├── user.module.ts (dengan PrismaModule) ✅
│
├── admins/
│   ├── dto/
│   │   ├── create-admin.dto.ts ✅
│   │   └── update-admin.dto.ts ✅
│   ├── admins.service.ts (dengan PrismaService) ✅
│   ├── admins.controller.ts ✅
│   ├── admins.module.ts (dengan PrismaModule) ✅
│
├── article/
│   ├── dto/
│   │   ├── create-article.dto.ts ✅
│   │   └── update-article.dto.ts ✅
│   ├── article.service.ts (dengan PrismaService) ✅
│   ├── article.controller.ts ✅
│   ├── article.module.ts (dengan PrismaModule) ✅
│
├── counselor/
│   ├── dto/
│   │   ├── create-counselor.dto.ts ✅
│   │   └── update-counselor.dto.ts ✅
│   ├── counselor.service.ts (dengan PrismaService) ✅
│   ├── counselor.controller.ts ✅
│   ├── counselor.module.ts (dengan PrismaModule) ✅
│
├── session/
│   ├── dto/
│   │   ├── create-session.dto.ts ✅
│   │   └── update-session.dto.ts ✅
│   ├── session.service.ts (dengan PrismaService) ✅
│   ├── session.controller.ts ✅
│   ├── session.module.ts (dengan PrismaModule) ✅
│
├── messages/
│   ├── dto/
│   │   ├── create-message.dto.ts ✅
│   │   └── update-message.dto.ts ✅
│   ├── messages.service.ts (dengan PrismaService) ✅
│   ├── messages.controller.ts ✅
│   ├── messages.module.ts (dengan PrismaModule) ✅
│
├── mood_entries/
│   ├── dto/
│   │   ├── create-mood_entry.dto.ts ✅
│   │   └── update-mood_entry.dto.ts ✅
│   ├── mood_entries.service.ts (dengan PrismaService) ✅
│   ├── mood_entries.controller.ts ✅
│   ├── mood_entries.module.ts (dengan PrismaModule) ✅
│
├── questionnaries/
│   ├── dto/
│   │   ├── create-questionnary.dto.ts ✅
│   │   └── update-questionnary.dto.ts ✅
│   ├── questionnaries.service.ts (dengan PrismaService) ✅
│   ├── questionnaries.controller.ts ✅
│   ├── questionnaries.module.ts (dengan PrismaModule) ✅
│
├── counseler-notes/
│   ├── dto/
│   │   ├── create-counseler-note.dto.ts ✅
│   │   └── update-counseler-note.dto.ts ✅
│   ├── counseler-notes.service.ts (dengan PrismaService) ✅
│   ├── counseler-notes.controller.ts ✅
│   ├── counseler-notes.module.ts (dengan PrismaModule) ✅
│
├── video-calls/
│   ├── dto/
│   │   ├── create-video-call.dto.ts ✅
│   │   └── update-video-call.dto.ts ✅
│   ├── video-calls.service.ts (dengan PrismaService) ✅
│   ├── video-calls.controller.ts ✅
│   ├── video-calls.module.ts (dengan PrismaModule) ✅
│
├── ratings/
│   ├── dto/
│   │   ├── create-rating.dto.ts ✅
│   │   └── update-rating.dto.ts ✅
│   ├── ratings.service.ts (dengan PrismaService) ✅
│   ├── ratings.controller.ts ✅
│   ├── ratings.module.ts (dengan PrismaModule) ✅
│
├── prisma/
│   ├── prisma.service.ts ✅
│   ├── prisma.module.ts ✅
│
└── app.module.ts (semua modules ter-import) ✅
```

---

## 📝 Catatan Penting

1. **Database Relations**: Semua service sudah ter-konfigurasi untuk menggunakan PrismaService
2. **Validation**: Semua DTO sudah menggunakan `class-validator` decorators
3. **Error Handling**: Pastikan database running sebelum test
4. **Default Values**: Beberapa field memiliki default values (createdAt, updatedAt)
5. **Unique Constraints**: Email dan phone di User model adalah unique

---

## 🐛 Troubleshooting

### Jika error \"Cannot find PrismaService\"
- Pastikan setiap module sudah import PrismaModule
- Cek bahwa semua service sudah inject PrismaService

### Jika validation error
- Pastikan data sesuai dengan tipe yang diharapkan
- Cek dokumentasi DTO untuk field yang required
- Periksa format dateTime (ISO 8601)

### Jika 404 Not Found
- Pastikan endpoint URL benar
- Periksa di Postman logs untuk method HTTP yang benar
- Verifikasi port server (default: 3000)

---

## ✨ Kesimpulan

✅ Semua DTO telah dibuat dengan validasi lengkap  
✅ Semua service ter-koneksi dengan PrismaService  
✅ Semua module ter-import di app.module.ts  
✅ Build compile tanpa error  
✅ Server running successfully di port 3000  
✅ Postman collection siap untuk testing  

Silakan import `POSTMAN_COLLECTION.json` ke Postman dan mulai testing!
