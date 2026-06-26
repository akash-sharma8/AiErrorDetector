# AI Error Detector

An intelligent web application that helps developers quickly identify, understand, and fix coding errors using AI-powered analysis. This tool uses advanced language models to provide detailed explanations, root cause analysis, and step-by-step solutions for various coding issues.

## 🎥 Demo

<p align="center">
  <img src="./assets/demo.gif" alt="PDF AI Assistant Demo" width="900">
</p>


## Features

- **Intelligent Error Analysis**: Paste error messages, stack traces, or code snippets and get instant AI-powered explanations
- **Real-time Chat Interface**: Interactive streaming responses using AI for immediate feedback
- **Error Categorization**: Handles multiple error types including:
  - Runtime errors
  - Build errors
  - API issues
  - Stack traces
  - Code debugging
- **Caching System**: Leverages Redis caching to reduce API calls and improve response times
- **Rate Limiting**: Built-in rate limiting (10 requests per 60 seconds per IP) to ensure fair usage
- **Request History**: MongoDB integration to store and retrieve past queries and responses
- **Markdown Support**: Beautiful formatting of AI responses with GitHub-flavored markdown support
- **Dark Mode Support**: Sleek dark-themed UI optimized for developer experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

### Frontend
- **Next.js 16.2.7** - React framework with App Router
- **React 19.2.4** - UI library
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Markdown** - Markdown rendering with GFM support

### Backend
- **Node.js with Next.js API Routes** - Serverless API handlers
- **Groq AI (Llama 3.1 8B)** - Primary LLM for error analysis
- **Google AI SDK** - Alternative AI provider support
- **Mongoose 9.6.3** - MongoDB object modeling
- **Upstash Redis** - Distributed caching and rate limiting

### Development Tools
- **ESLint 9** - Code quality and linting
- **PostCSS 4** - CSS processing with Tailwind CSS

## Project Structure

```
ai-error-detector/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.js          # Main AI chat API 
│   ├── layout.js                 # Root layout 
|   ├── pages.js
interface
│   └── globals.css               # Global styles component
│   ├── ResponseBox.jsx           # AI response 
|   ├── ErrorForm.jsx     
display component
├── lib/
│   ├── dbConnect.js              # MongoDB connection handler
│   ├── rateLimit.js              # Rate limiting logic (10 req/60s)
│   └── redis.js                  # Redis client configuration
├── models/
│   └── history.js                # MongoDB History schema (stores queries & responses)
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
├── next.config.mjs               # Next.js configuration
├── tailwind.config.mjs           # Tailwind CSS configuration
├── postcss.config.mjs            # PostCSS configuration
├── jsconfig.json                 # JavaScript path aliases
├── eslint.config.mjs             # ESLint rules
└── README.md                     # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- MongoDB database (local or Atlas)
- Redis instance (Upstash or self-hosted)
- Groq API key
- Google AI API key (optional, for fallback)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-error-detector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-error-detector

   # Redis Cache & Rate Limiting
   UPSTASH_REDIS_REST_URL=https://your-redis-url.upstash.io
   UPSTASH_REDIS_REST_TOKEN=your-redis-token

   # AI Model APIs
   GROQ_API_KEY=your-groq-api-key
   GOOGLE_GENERATIVE_AI_API_KEY=your-google-ai-key

   # Node Environment
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   The application will be available at [http://localhost:3000](http://localhost:3000)

## How It Works

### Error Detection Flow

1. **User Input**: Developer pastes an error message, stack trace, or code snippet
2. **API Request**: Chat interface sends the message to `/api/chat/route.js`
3. **Cache Check**: System checks Redis cache for identical previous queries
4. **Rate Limiting**: Validates IP-based rate limit (10 requests/minute)
5. **AI Analysis**: If not cached, sends request to Groq AI (Llama 3.1)
6. **Response Streaming**: Streams back detailed analysis including:
   - Error explanation in simple terms
   - Root cause identification
   - Step-by-step fix instructions
   - Corrected code examples
   - Best practices to prevent recurrence
7. **History Storage**: Saves prompt and response to MongoDB for future reference
8. **Caching**: Stores response in Redis for faster retrieval of similar queries

### System Prompt

The AI system is configured with a specialized prompt that ensures it:
- Explains errors clearly for developers
- Identifies root causes accurately
- Provides actionable step-by-step solutions
- Offers corrected code when applicable
- Educates developers to prevent similar issues

## API Endpoints

### POST `/api/chat`
Sends a message and receives AI error analysis.

**Request:**
```json
{
  "messages": [
    {
      "parts": [
        {
          "text": "Your error message or code here"
        }
      ]
    }
  ]
}
```

**Response:** Streaming text response with AI analysis

## Rate Limiting

- **Limit**: 10 requests per 60 seconds per IP address
- **Header**: Uses `x-forwarded-for` or request IP
- **Status Code**: Returns 429 (Too Many Requests) when exceeded

## Caching Strategy

- **Duration**: Redis cached responses are used for identical queries
- **Key Format**: `ai:{latest-message-text}`
- **Benefit**: Reduces API calls to Groq and improves response time

## Available Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint code quality checks
```

## Performance Considerations

- **Streaming Responses**: API streams responses in real-time for better UX
- **Caching**: Frequently asked questions are cached in Redis
- **Rate Limiting**: Prevents abuse and reduces API costs
- **Database Indexes**: MongoDB stores history with timestamps for quick retrieval
- **Code Splitting**: Next.js automatically optimizes bundle size

## Security Features

- Rate limiting by IP to prevent abuse
- Input validation with Zod schema
- Secure environment variable management
- MongoDB connection pooling with Mongoose
- API error handling and status codes

## Deployment

### Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables in Vercel settings
4. Deploy with one click

### Self-Hosted

```bash
npm run build
npm start
```

### Docker Deployment

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Environment Configuration

See `.env.local` template for all required variables. Key configurations:
- `MONGODB_URI`: Connection string to your MongoDB database
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`: Redis instance for caching
- `GROQ_API_KEY`: Groq API key for LLM access

## Future Enhancements

- [ ] User authentication and personalized history
- [ ] Multiple AI model support with model switching
- [ ] Error pattern recognition and statistics
- [ ] Code snippet syntax highlighting
- [ ] Export chat history as PDF
- [ ] Real-time collaboration features
- [ ] Browser extension for in-context error detection

## Troubleshooting

### "Too many requests" error
- Your IP has exceeded 10 requests per 60 seconds. Wait before retrying.

### No AI response
- Check MongoDB and Redis connectivity
- Verify API keys in `.env.local`
- Check Groq API status

### Database connection failed
- Ensure `MONGODB_URI` is correct
- Verify database credentials
- Check network access for MongoDB Atlas

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Groq API Documentation](https://console.groq.com/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Redis Documentation](https://redis.io/docs/)

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or contributions, please create an issue in the repository.
