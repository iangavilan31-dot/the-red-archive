@echo off
rem Dev launcher — keeps Vite's cwd on the long path (8.3 paths break its fs allow list)
cd /d "C:\Projects with Code\websites\the-red-archive"
npm run dev
