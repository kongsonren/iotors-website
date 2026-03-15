@echo off
chcp 65001 >nul
echo ========================================
echo   IOTOR 宜欧特内部管理系统
echo   服务器启动脚本
echo ========================================
echo.
cd /d "%~dp0"
echo 正在启动服务器...
echo.
node server.js
pause
