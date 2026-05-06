# Using Free Google Gemini API

The application now uses **Google Gemini API** which has a generous free tier!

## Get Your Free API Key

1. **Visit Google AI Studio**: https://makersuite.google.com/app/apikey

2. **Sign in** with your Google account

3. **Click "Create API Key"**

4. **Copy the API key** (starts with `AIza...`)

## Free Tier Limits

✅ **60 requests per minute** (more than enough for testing!)
✅ **Gemini 1.5 Flash model** (fast and capable)
✅ **No credit card required**
✅ **No expiration**

## Configure Your App

1. **Edit `.env` file** in `learning-path-backend/`:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/learning_path
GOOGLE_API_KEY=AIza...your-actual-key-here
CORS_ORIGINS=http://localhost:5173
```

2. **Reinstall dependencies**:
```bash
cd learning-path-backend
pip install -r requirements.txt
```

3. **Start the backend**:
```bash
uvicorn app.main:app --reload
```

That's it! The app will now use Google's free AI API instead of paid services.

## What Changed?

- ✅ Replaced Anthropic Claude with Google Gemini
- ✅ Updated `requirements.txt` to use `google-generativeai`
- ✅ Modified `ai_service.py` to use Gemini API
- ✅ Updated config to use `GOOGLE_API_KEY`

## API Comparison

| Feature | Anthropic Claude | Google Gemini (FREE) |
|---------|-----------------|---------------------|
| Cost | Paid ($) | **FREE** |
| Rate Limit | Pay-per-use | 60 req/min |
| Quality | Excellent | Very Good |
| Setup | Credit card needed | **No card needed** |

## Alternative Free Options

If you want to try other free APIs:

### Hugging Face (Free)
```python
# Install: pip install huggingface_hub
from huggingface_hub import InferenceClient
client = InferenceClient(token="your-hf-token")
```

### Groq (Free, Fast)
```python
# Install: pip install groq
from groq import Groq
client = Groq(api_key="your-groq-key")
```

But **Google Gemini is recommended** for the best free experience!
