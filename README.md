<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1WBBRabE86Ts9eFSSuHvEyHj6im_uys1w

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key (optional)

3. Run the development server:
   ```bash
   npm run dev
   ```

## Build for Production

To build the project for deployment on a web server:

1. Build the project:
   ```bash
   npm run build
   ```

2. The built files will be in the `dist/` directory

3. Serve the built files using any static web server:
   ```bash
   # Using Python's built-in server
   cd dist
   python3 -m http.server 8080
   
   # Or using Node.js serve package
   npx serve dist
   
   # Or deploy to any static hosting service (GitHub Pages, Netlify, Vercel, etc.)
   ```

4. Open your browser and navigate to `http://localhost:8080`
