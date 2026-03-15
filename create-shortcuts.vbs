Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

' 获取当前脚本所在目录
strScriptDir = fso.GetParentFolderName(WScript.ScriptFullName)

' 设置快捷方式属性
strAppDir = strScriptDir
strExePath = "C:\Windows\System32\cmd.exe"
strArgs = "/c cd /d """ & strAppDir & """ && node server.js"
strIconPath = strAppDir & "\node_modules\express\icons\express.ico"

' 创建桌面快捷方式
strDesktop = WshShell.SpecialFolders("Desktop")
strShortcutPath = strDesktop & "\IOTOR 内部管理系统.lnk"

Set oShellLink = WshShell.CreateShortcut(strShortcutPath)
oShellLink.TargetPath = strExePath
oShellLink.Arguments = strArgs
oShellLink.Description = "IOTOR 宜欧特内部管理系统服务器"
oShellLink.IconLocation = "C:\Windows\System32\cmd.exe,0"
oShellLink.WorkingDirectory = strAppDir
oShellLink.WindowStyle = 1
oShellLink.Save

' 创建浏览器快捷方式（直接打开登录页面）
strBrowserPath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
strBrowserArgs = "http://localhost:3000/login-entry.html"
strBrowserShortcutPath = strDesktop & "\IOTOR 登录页面.lnk"

Set oBrowserLink = WshShell.CreateShortcut(strBrowserShortcutPath)
oBrowserLink.TargetPath = strBrowserPath
oBrowserLink.Arguments = strBrowserArgs
oBrowserLink.Description = "IOTOR 宜欧特内部管理系统登录页面"
oBrowserLink.IconLocation = "C:\Windows\System32\shell32.dll,13"
oBrowserLink.WorkingDirectory = strAppDir
oBrowserLink.WindowStyle = 1
oBrowserLink.Save

MsgBox "IOTOR 内部管理系统快捷方式已创建成功！" & vbCrLf & vbCrLf & _
       "桌面快捷方式：" & vbCrLf & _
       "1. IOTOR 内部管理系统.lnk - 启动服务器" & vbCrLf & _
       "2. IOTOR 登录页面.lnk - 打开登录页面" & vbCrLf & vbCrLf & _
       "使用方法：" & vbCrLf & _
       "1. 双击 'IOTOR 内部管理系统.lnk' 启动服务器" & vbCrLf & _
       "2. 双击 'IOTOR 登录页面.lnk' 打开浏览器登录页面" & vbCrLf & vbCrLf & _
       "或者直接访问：http://localhost:3000/login-entry.html", vbInformation, "部署完成"
