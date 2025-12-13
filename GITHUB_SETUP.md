# 🚀 Push to GitHub - Quick Guide

## Steps to Push to GitHub

### 1. Create Repository on GitHub

1. Go to https://github.com/AhmedBsl
2. Click "New repository" (green button)
3. Repository name: `autodz-frontend` (or any name you want)
4. Description: "AUTO DZ - Vehicle History Verification Frontend"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license
7. Click "Create repository"

### 2. Push from Command Line

Open PowerShell in the `autodz` folder and run:

```bash
# Check if git is initialized
git status

# If not initialized, run:
git init

# Configure git (if not already done)
git config user.name "AhmedBsl"
git config user.email "your-email@example.com"

# Add all files
git add .

# Commit
git commit -m "Initial commit: AUTO DZ Frontend Application"

# Rename branch to main
git branch -M main

# Add remote (replace YOUR_REPO_NAME with your actual repo name)
git remote add origin https://github.com/AhmedBsl/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

### 3. If Repository Already Exists

If you already created the repo on GitHub, use:

```bash
git remote add origin https://github.com/AhmedBsl/autodz-frontend.git
git push -u origin main
```

### 4. Authentication

If asked for credentials:
- **Username:** Your GitHub username (AhmedBsl)
- **Password:** Use a **Personal Access Token** (not your password)
  - Go to GitHub Settings → Developer settings → Personal access tokens
  - Generate new token with `repo` permissions
  - Use that token as password

---

## ✅ Quick Commands (Copy & Paste)

```bash
cd C:\Users\a\Desktop\PFE\autodz
git init
git add .
git commit -m "Initial commit: AUTO DZ Frontend Application"
git branch -M main
git remote add origin https://github.com/AhmedBsl/autodz-frontend.git
git push -u origin main
```

**Replace `autodz-frontend` with your actual repository name!**

---

## 📝 What Gets Pushed

✅ All source code (`src/`)
✅ Configuration files
✅ Images (`public/images/`)
✅ Documentation (`FRONTEND.md`, `BACKEND_REQUIREMENTS.md`)
❌ `node_modules/` (excluded by .gitignore)
❌ `.env` (excluded by .gitignore)

---

**After pushing, your code will be on GitHub!** 🎉

