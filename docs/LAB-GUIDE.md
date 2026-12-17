# Lab Guide: Windows → VirtualBox Ubuntu → Docker → GitHub → GitHub Pages

This guide follows the **Open-Ended Lab** tasks in order (Tasks 2–5, OS investigations, and the report).
Task 1, the portfolio itself, is already done.

Where each step happens:

- 🪟 **Windows**: your laptop
- 📦 **VirtualBox**: the VirtualBox window or menus
- 🖥️ **Ubuntu terminal**: inside the VM, open it with `Ctrl + Alt + T`
- 🌐 **Ubuntu browser**: Firefox inside the VM

📸 marks a screenshot for the report. Lines starting with `#` inside command boxes are comments; you don't type them.

---

## Part 0: Prepare the VirtualBox VM

### 0.1 Give the VM enough resources
📦 Shut the VM down, then open **Settings**:
- **System → Motherboard → Base Memory:** at least **4096 MB**
- **System → Processor:** **2 CPUs**
- **Network → Adapter 1:** **NAT** (the default; this gives the VM internet access)

Start the VM, then 🖥️ check the Ubuntu version and the free disk space (you need roughly **5 GB free**):
```bash
lsb_release -a
df -h ~
```
📸 **Screenshot:** `lsb_release -a`. It shows which Ubuntu you used.

### 0.2 Small things that make VirtualBox easier
- **Copy and paste in the Ubuntu terminal** use `Ctrl + Shift + C` and `Ctrl + Shift + V`. Plain `Ctrl + V` doesn't work there.
- **Do all browser steps (GitHub, downloads) in Firefox inside the VM.** Then you never need to copy anything between Windows and Ubuntu, and your token stays inside the VM.
- **Screenshots for the report:** on Windows, press `Win + Shift + S`, select the VM window, and paste straight into the Word report. Make the terminal text bigger first (`Ctrl + +` in the terminal) so it's readable.

### 0.3 Get the project into Ubuntu
🌐 In **Firefox inside the VM**, sign in to claude.ai, open this conversation and download **nigam-portfolio.zip**. It saves to `~/Downloads`.

> **Alternative: shared folder.** 📦 **Devices → Insert Guest Additions CD image…**, install it, and restart. Then **Devices → Shared Folders → Shared Folders Settings → +**, choose the Windows folder containing the zip, and tick **Auto-mount**. In Ubuntu, run `sudo usermod -aG vboxsf $USER`, log out and in again, and the folder appears under `/media/sf_<folder name>`.

🖥️ Unpack it:
```bash
sudo apt update
sudo apt install -y unzip curl
cd ~
unzip ~/Downloads/nigam-portfolio.zip
cd ~/portfolio
ls -la
```
- `sudo` runs a command as administrator (it asks for your Ubuntu password; nothing shows while typing).
- `apt` installs software. `cd` changes folder. `~` is your home folder. `ls -la` lists all files, including hidden ones such as `.gitignore`.

---

## Part A (Task 2): Install Docker and verify it

### What Docker is
Docker packages an application and everything it needs into an **image** (a read-only template). A **container** is a running, isolated copy of an image.

Unlike your VirtualBox VM, which runs a whole separate Ubuntu kernel, **a container shares the host's Linux kernel**. The kernel isolates the container using **namespaces** (it gets its own process list, network and filesystem) and limits it using **cgroups** (CPU and memory). That's why containers start in about a second and use very little memory.

### A1. Install
🖥️
```bash
sudo apt install -y docker.io docker-compose-v2
```
This installs the Docker engine and the `docker compose` command from Ubuntu's own repository.
> If `docker-compose-v2` is "not found", follow https://docs.docker.com/engine/install/ubuntu/ instead.

📸 **Screenshot:** the end of the installation output.

### A2. Let your user run Docker
```bash
sudo usermod -aG docker $USER
newgrp docker
groups
```
Docker is controlled through a special file, `/var/run/docker.sock`, that only `root` and the `docker` group may use. This adds you to that group (`groups` should now list `docker`). If a later command says *permission denied*, log out and back in.

### A3. Verify the installation and the service
```bash
docker --version
docker compose version
sudo systemctl status docker
```
- `systemctl status docker` shows the Docker **service** (a background daemon called `dockerd`). Look for **active (running)** in green. Press `q` to exit.
- If it isn't running: `sudo systemctl enable --now docker` starts it and makes it start on every boot.

```bash
docker run hello-world
```
This downloads a tiny test image and runs it. It should print **"Hello from Docker!"**

📸 **Screenshots:**
- versions
- `systemctl status docker` showing *active (running)*
- the hello-world output

---

## Part B (Task 3): Run the portfolio locally with Docker

### The Docker files in this project
| File | Purpose |
|---|---|
| `Dockerfile` | The recipe for the image. **Stage 1** uses Node.js to build the website into plain HTML/CSS/JS. **Stage 2** copies only those finished files into a small **Nginx** web-server image, leaving Node.js and the source code behind. |
| `nginx.conf` | How Nginx serves the site: compression, caching, security headers, and sending unknown addresses to `index.html`. |
| `docker-compose.yml` | Builds and runs everything with one command. It maps **port 8080 on Ubuntu → port 80 in the container**. |
| `.dockerignore` | Files Docker must not copy into the build (`node_modules`, `.env` secrets…). |

### B1. Build the image and start the container
🖥️ In `~/portfolio`:
```bash
docker compose up --build -d
```
- `--build` builds the image from the Dockerfile first. `-d` runs the container in the background.
- The first build takes a few minutes (it downloads Node.js and Nginx and installs packages). It ends with `Container nigam-portfolio Started`.

📸 **Screenshot:** the build output, especially the `✓ built` line and *Started*.

### B2. Show the image and the running container
```bash
docker images
docker ps
```
- `docker images` lists images on the machine: you'll see **nigam-portfolio** (about 100 MB).
- `docker ps` lists **running** containers: **nigam-portfolio**, status **Up … (healthy)**, ports **0.0.0.0:8080->80/tcp**. (*healthy* comes from the `HEALTHCHECK` in the Dockerfile, which checks the site every 30 seconds.)

📸 **Screenshots:** `docker images` and `docker ps`.

### B3. Open it in the browser
🌐 Firefox in the VM → **http://localhost:8080**

📸 **Screenshot:** the portfolio at `localhost:8080`, with the address bar visible. A second one scrolled to Projects or in dark mode is a nice extra.

### Useful commands
```bash
docker compose logs --tail 20   # Nginx's log of requests
docker compose down             # stop and remove the container
docker compose up --build -d    # rebuild after changing content
```

| Problem | Fix |
|---|---|
| `permission denied … docker.sock` | `newgrp docker`, or log out and in |
| `port is already allocated` | In `docker-compose.yml` change `"8080:80"` to `"8081:80"` and use http://localhost:8081 |
| `429 Too Many Requests` | Docker Hub limits anonymous downloads. Wait a few minutes, or run `docker login` with a free Docker Hub account |
| Build is very slow or killed | Give the VM more memory (Part 0.1) |

---

## Part C: OS practical investigations

Your teacher may ask about **processes, resource usage, permissions and networking**. Run these with the container running (`docker ps` shows it). 📸 Screenshot each one; the report template already has a short explanation for each.

### C1. Processes and PID namespaces
```bash
docker top nigam-portfolio
docker exec nigam-portfolio ps
ps -ef | grep "[n]ginx"
```
- `docker top` lists the processes running in the container: one Nginx **master** process (runs as root) and several **worker** processes (handle requests, unprivileged).
- `docker exec … ps` runs `ps` *inside* the container: there, the master process is **PID 1**, as if it were the first process of a whole system.
- `ps -ef` on Ubuntu shows the **same** Nginx processes with **different, larger PIDs**.
- **Explanation:** the container has its own **PID namespace**. It sees only its own processes, numbered from 1, while the host sees them as ordinary processes. A container is just isolated processes on the host.

### C2. The container shares the host kernel
```bash
docker exec nigam-portfolio cat /etc/os-release
cat /etc/os-release
docker exec nigam-portfolio uname -r
uname -r
```
- **Explanation:** the container reports **Alpine Linux** while the host is **Ubuntu**, but `uname -r` shows the **same kernel version** in both. Containers bring their own files and libraries, but use the host's kernel. Your VirtualBox VM, in contrast, runs its own separate kernel on top of Windows.

### C3. Resource usage and cgroups
```bash
docker stats --no-stream
docker update --memory 64m --memory-swap 64m --cpus 0.5 nigam-portfolio
docker stats --no-stream
```
- The first `docker stats` shows CPU %, **memory (only a few MB)** and the number of processes (PIDS).
- `docker update` applies limits: at most 64 MB of RAM and half a CPU core. The second `docker stats` shows the memory **LIMIT** is now **64MiB**.
- **Explanation:** Docker uses **cgroups** (control groups), a kernel feature that measures and limits the CPU and memory a group of processes may use.
- Remove the limits afterwards by recreating the container: `docker compose up -d --force-recreate`

### C4. Permissions
```bash
ls -l /var/run/docker.sock
id
docker exec nigam-portfolio id nginx
docker exec nigam-portfolio ls -l /usr/share/nginx/html
```
- `docker.sock` is owned by `root` with group `docker`, permissions `srw-rw----`: only root and the docker group can control Docker. That's why you joined the `docker` group in A2 (`id` lists it). Being in this group is effectively root-level access, so only trusted users should be added.
- Inside the container, Nginx's workers run as user **nginx (uid 101)**, not root. The website files are owned by root and are read-only to others (`-rw-r--r--`), so the web server can read them but not change them.
- **Tip:** in `ps -ef` on the host, the worker processes may show a different user name, because Linux stores only the **numeric UID** (101). Each system looks the name up in its own `/etc/passwd`.

### C5. Networking
```bash
docker port nigam-portfolio
docker network ls
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' nigam-portfolio
sudo ss -tlnp | grep 8080
curl -I http://localhost:8080
```
- `docker port` shows the **port mapping**: container port 80 → host port 8080.
- `docker network ls` shows Docker's networks. Compose created **portfolio_default**, a private **bridge** network.
- `docker inspect … IPAddress` shows the container's own private IP (e.g. `172.18.0.2`).
- `ss -tlnp` shows that Ubuntu is **listening on port 8080** and forwarding it to the container.
- `curl -I` sends a request and shows the reply headers: `HTTP/1.1 200 OK` and `Server: nginx`.
- **Explanation:** the container lives on an isolated virtual network. Publishing the port (`8080:80`) is what makes it reachable from the Ubuntu browser.

### C6. Image layers
```bash
docker history nigam-portfolio
```
- **Explanation:** an image is a stack of read-only **layers**, one per Dockerfile instruction. The Nginx base is about 50 MB, while your website layer is only about 2 MB. Layers are cached and shared, so rebuilding after a small change is fast.

---

## Part D (Task 4): Publish to GitHub from the Ubuntu terminal

### D1. Install and configure Git
🖥️
```bash
sudo apt install -y git
git --version
git config --global user.name "Nigam Siddiqui"
git config --global user.email "nigamsiddiqui376@gmail.com"
git config --global init.defaultBranch main
```
Use the email of your GitHub account (change it above if it's a different one). It's written into every commit.

### D2. Create the repository
🌐 GitHub (Firefox in the VM) → **+** → **New repository**:
- **Name:** `Nigamm673.github.io` (exactly this, so the site lives at `https://nigamm673.github.io/`)
- **Public**, and **no** README, .gitignore or license (the project already has them)

📸 **Screenshot:** the new empty repository.

### D3. Create an access token
GitHub doesn't accept your password in the terminal.
🌐 Profile picture → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)**:
- **Note:** `Ubuntu portfolio`
- **Expiration:** 30 days
- **Scopes:** tick **`repo`** and **`workflow`**. The project contains a GitHub Actions file, and pushing it requires `workflow`.

Copy the token. **Never** put it in a file, a commit or a screenshot.

### D4. Commit
🖥️ In `~/portfolio`:
```bash
git init
git status
git add .
git status
git commit -m "Initial commit: portfolio website with Docker and GitHub Pages setup"
git log --oneline
```
- `git init` turns the folder into a repository.
- `git add .` stages every file. `node_modules` and `dist` are excluded by `.gitignore`.
- `git commit` saves the snapshot. `git log --oneline` shows its short ID (e.g. `a1b2c3d`).

📸 **Screenshots:**
- `git status` after `git add .`
- the commit output
- `git log --oneline`

### D5. Push
```bash
git remote add origin https://github.com/Nigamm673/Nigamm673.github.io.git
git remote -v
git push -u origin main
```
When asked, enter **Username:** `Nigamm673`, and for **Password**, paste the **token** (`Ctrl + Shift + V`; nothing appears while you paste).

📸 **Screenshots:**
- `git remote -v`
- the successful push (`main -> main`)

### D6. Verify
```bash
git status
```
It should say *"Your branch is up to date with 'origin/main'"* and *"nothing to commit, working tree clean"*.

🌐 Open **https://github.com/Nigamm673/Nigamm673.github.io**. Check that `Dockerfile`, `README.md`, `docker-compose.yml`, `nginx.conf`, `src/` and `.github/workflows/` are there.

📸 **Screenshot:** the repository file list.

---

## Part E (Task 5): GitHub Pages

GitHub Pages only hosts **static files**. It doesn't run Docker. The workflow in `.github/workflows/deploy.yml` makes GitHub build the site on its own Ubuntu machine and publish it every time you push to `main`.

1. 🌐 Repository → **Settings → Pages → Build and deployment → Source: GitHub Actions**. 📸
2. 🌐 Open the **Actions** tab and wait for **Deploy to GitHub Pages** to show green ✓ on **build** and **deploy** (1–2 minutes). If it failed before Pages was switched on, open it and click **Re-run all jobs**. 📸
3. 🌐 Open **https://nigamm673.github.io/** 📸

   Check the navigation links, a project page, dark mode, the CV download and the terminal.

4. **Prove the live site matches the repository:** the footer of the live site shows **`build a1b2c3d`**. Compare it with:
   ```bash
   git log --oneline -1
   ```
   📸 **Screenshot:** both IDs (they match).

> If an old version shows, refresh with `Ctrl + Shift + R`. The first deployment can take a few minutes.

---

## Part F: The report

Open **Nigam-Siddiqui-OEL-Report-Template.docx** (sent separately) in Word on Windows:
1. Fill in your **Student ID** and **Section**.
2. Paste each screenshot under its heading (`Win + Shift + S`, then `Ctrl + V`) and delete the grey placeholder box.
3. Check the two links, then **File → Save As → PDF**.

### Final checklist (from the assignment)
- [ ] Portfolio website completed
- [ ] Docker installed and verified (versions, service status, hello-world)
- [ ] Portfolio running locally through Docker (build, `docker images`, `docker ps`, browser)
- [ ] GitHub repository created
- [ ] Code pushed through the Ubuntu terminal
- [ ] Website published with GitHub Pages
- [ ] Repository URL in the report: https://github.com/Nigamm673/Nigamm673.github.io
- [ ] Live URL in the report: https://nigamm673.github.io/
- [ ] Screenshots for every task and every OS investigation (C1–C6)
