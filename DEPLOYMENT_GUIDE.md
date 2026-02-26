# Netlify Deployment Guide for J&G Trinity Care

Follow these steps to migrate and deploy your website to Netlify.

## Step 1: Prepare Your Project
We have already prepared the following files for you:
- `netlify.toml`: Build configurations and routing rules.
- `.gitignore`: Ensures development files aren't uploaded.
- `README.md`: General project information.

## Step 2: Push to GitHub
1. Create a new repository on [GitHub](https://github.com/new).
2. Initialize git and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit for Netlify migration"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

## Step 3: Connect to Netlify
1. Go to [Netlify](https://app.netlify.com/).
2. Click **Add new site** > **Import from Git**.
3. Choose **GitHub** and authorize.
4. Select your repository.
5. The build settings should auto-populate:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy [Site Name]**.

## Step 4: Configure Custom Domain (Optional)
1. In Netlify, go to **Domain management**.
2. Click **Add custom domain**.
3. Enter your domain (e.g., `jgtrinitycare.com`) and follow the DNS instructions.

## Troubleshooting
- **Build Fails:** Check the deploy logs in Netlify. Ensure all dependencies are correctly listed in `package.json`.
- **Images Not Loading:** Ensure images are imported correctly using the `src/assets` path.
- **404 on Refresh:** The `[[redirects]]` section in `netlify.toml` handles this. If you still see 404s, verify that file exists.