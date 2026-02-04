-- Create user uploads table for user-generated content
CREATE TABLE public.user_uploads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  unlock_fee INTEGER DEFAULT 0,
  duration INTEGER,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create payment records table
CREATE TABLE public.payment_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('registration', 'content_unlock', 'points_purchase', 'withdrawal', 'refund')),
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  reference TEXT UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create points trading table
CREATE TABLE public.points_trading (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  points_amount INTEGER NOT NULL,
  rate DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Create referral records table
CREATE TABLE public.referral_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  referred_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  points_earned INTEGER DEFAULT 1,
  is_activated BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (referrer_id, referred_id)
);

-- Create admin rates configuration table
CREATE TABLE public.admin_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL,
  setting_value DECIMAL(10,2) NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES public.profiles(id),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create quran verses table for advanced recitation checker
CREATE TABLE public.quran_verses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  surah_number INTEGER NOT NULL,
  verse_number INTEGER NOT NULL,
  surah_name_arabic TEXT NOT NULL,
  surah_name_english TEXT NOT NULL,
  verse_text_arabic TEXT NOT NULL,
  verse_text_transliteration TEXT,
  verse_audio_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (surah_number, verse_number)
);

-- Create detailed recitation results table
CREATE TABLE public.recitation_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recitation_id UUID REFERENCES public.recitations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  surah_number INTEGER,
  verse_number INTEGER,
  word_accuracy DECIMAL(5,2),
  tajweed_score DECIMAL(5,2),
  pronunciation_score DECIMAL(5,2),
  overall_score DECIMAL(5,2),
  feedback TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user content unlock history
CREATE TABLE public.content_unlocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content_id UUID NOT NULL REFERENCES public.user_uploads(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount_paid DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, content_id)
);

-- Enable RLS
ALTER TABLE public.user_uploads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points_trading ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quran_verses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recitation_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_unlocks ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_uploads
CREATE POLICY "Users can view published uploads" ON public.user_uploads
  FOR SELECT USING (is_published = true OR auth.uid() = user_id);

CREATE POLICY "Users can create own uploads" ON public.user_uploads
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own uploads" ON public.user_uploads
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all uploads" ON public.user_uploads
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for payment_records
CREATE POLICY "Users can view own payments" ON public.payment_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own payments" ON public.payment_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all payments" ON public.payment_records
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for points_trading
CREATE POLICY "Users can view own trades" ON public.points_trading
  FOR SELECT USING (auth.uid() = seller_id OR auth.uid() = buyer_id);

CREATE POLICY "Users can create trades" ON public.points_trading
  FOR INSERT WITH CHECK (auth.uid() = seller_id);

CREATE POLICY "Admins can manage trades" ON public.points_trading
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for referral_records
CREATE POLICY "Users can view own referrals" ON public.referral_records
  FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);

CREATE POLICY "System can create referrals" ON public.referral_records
  FOR INSERT WITH CHECK (true);

-- RLS Policies for admin_rates
CREATE POLICY "Everyone can view rates" ON public.admin_rates
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage rates" ON public.admin_rates
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for quran_verses
CREATE POLICY "Everyone can view quran verses" ON public.quran_verses
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage verses" ON public.quran_verses
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for recitation_details
CREATE POLICY "Users can view own results" ON public.recitation_details
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own results" ON public.recitation_details
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all results" ON public.recitation_details
  FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for content_unlocks
CREATE POLICY "Users can view own unlocks" ON public.content_unlocks
  FOR SELECT USING (auth.uid() = user_id OR auth.uid() = creator_id);

CREATE POLICY "Users can create unlocks" ON public.content_unlocks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Trigger for updated_at
CREATE TRIGGER update_user_uploads_updated_at
  BEFORE UPDATE ON public.user_uploads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_payment_records_updated_at
  BEFORE UPDATE ON public.payment_records
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_admin_rates_updated_at
  BEFORE UPDATE ON public.admin_rates
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
