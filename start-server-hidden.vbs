Set ws = CreateObject("Wscript.Shell")
ws.Run "cmd /c cd /d ""%~dp0"" && node server.js", 0, false
