-- ============================================================================
-- ANH NGỮ THANH BÌNH — THIẾT LẬP WEB PUSH NOTIFICATIONS (v8.2.0)
-- ============================================================================
-- Chạy đoạn SQL này trong Supabase Dashboard -> SQL Editor -> Run.
-- Sau đó tạo cặp khóa VAPID và dán VAPID_PUBLIC_KEY vào đầu file app.js.
-- ============================================================================

-- 1. Tạo bảng lưu Push Subscriptions của học sinh
CREATE TABLE IF NOT EXISTS public.push_subscriptions (
  id BIGSERIAL PRIMARY KEY,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  student_id TEXT,
  student_name TEXT,
  grade TEXT,
  class_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_push_subscriptions_grade_class
  ON public.push_subscriptions (grade, class_name);

-- 2. Bật Row Level Security (RLS)
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;

-- Cho phép ứng dụng học sinh (anon key) đăng ký & cập nhật subscription của chính mình
DROP POLICY IF EXISTS "Allow anon insert push_subscriptions" ON public.push_subscriptions;
CREATE POLICY "Allow anon insert push_subscriptions"
  ON public.push_subscriptions
  FOR INSERT
  TO anon
  WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anon update push_subscriptions" ON public.push_subscriptions;
CREATE POLICY "Allow anon update push_subscriptions"
  ON public.push_subscriptions
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- Lưu ý bảo mật: KHÔNG cấp quyền SELECT/DELETE cho anon; chỉ Edge Function (dùng SERVICE_ROLE_KEY) mới đọc danh sách endpoint để gửi thông báo.

-- ============================================================================
-- HƯỚNG DẪN KÍCH HOẠT BẮN THÔNG BÁO TỰ ĐỘNG 19h30 (GIỜ VN = 12:30 UTC)
-- ============================================================================
-- Bước 1: Tạo cặp khóa VAPID trên máy tính bằng lệnh:
--   npx web-push generate-vapid-keys
--
-- Bước 2: Dán Public Key vào dòng `const VAPID_PUBLIC_KEY = "...";` ở đầu file `app.js`.
--
-- Bước 3: Lưu 3 Secret trên Supabase Edge Functions:
--   supabase secrets set VAPID_PUBLIC_KEY="<public-key>"
--   supabase secrets set VAPID_PRIVATE_KEY="<private-key>"
--   supabase secrets set VAPID_SUBJECT="mailto:thaybinh@anhnguthanhbinh.vn"
--
-- Bước 4: Tạo Edge Function `send-daily-reminder` đọc bảng `push_subscriptions`
--   (lọc những em chưa có bài trong bảng `leaderboard` ngày hôm nay), rồi gửi Web Push
--   với payload JSON:
--   {
--     "title": "Anh Ngữ Thanh Bình 🔥",
--     "body": "Còn 30 phút mục tiêu hôm nay! Vào làm nhanh 1 bài để giữ chuỗi nhé!",
--     "url": "./index.html"
--   }
--
-- Bước 5: Lập lịch chạy tự động mỗi ngày lúc 19h30 giờ Việt Nam (12:30 UTC) bằng pg_cron:
--   SELECT cron.schedule(
--     'daily-study-reminder-1930-vn',
--     '30 12 * * *',
--     $$ SELECT net.http_post(
--          url := 'https://<PROJECT_REF>.supabase.co/functions/v1/send-daily-reminder',
--          headers := '{"Authorization": "Bearer <SERVICE_ROLE_KEY>"}'::jsonb
--        ); $$
--   );
