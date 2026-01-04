# How to Push to GitHub

## Option 1: Using Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Give it a name (e.g., "Token Trading Table")
   - Select scopes: `repo` (full control of private repositories)
   - Click "Generate token"
   - **Copy the token immediately** (you won't see it again)

2. **Push using the token:**
   ```bash
   git push -u origin main
   ```
   When prompted:
   - **Username:** `Vijay-dev01`
   - **Password:** Paste your Personal Access Token (NOT your GitHub password)

## Option 2: Update Remote URL with Token (One-time setup)

If you want to avoid entering credentials each time:

```bash
# Replace YOUR_TOKEN with your actual token
git remote set-url origin https://YOUR_TOKEN@github.com/Vijay-dev01/Token-Trading-Table-application.git
```

## Option 3: Use SSH (Alternative)

1. Generate SSH key (if you don't have one):
   ```bash
   ssh-keygen -t ed25519 -C "vijayajay3535@gmail.com"
   ```

2. Add SSH key to GitHub:
   - Copy the public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub → Settings → SSH and GPG keys → New SSH key
   - Paste the key and save

3. Update remote URL:
   ```bash
   git remote set-url origin git@github.com:Vijay-dev01/Token-Trading-Table-application.git
   ```

4. Push:
   ```bash
   git push -u origin main
   ```

