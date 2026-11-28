@echo off
rem Ouvre le portfolio via un petit serveur local (les animations ne tournent pas en double-cliquant sur index.html).
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$p=8080; $l=New-Object Net.HttpListener; $l.Prefixes.Add(\"http://localhost:$p/\"); $l.Start();" ^
  "Start-Process \"http://localhost:$p/index.html\";" ^
  "Write-Host 'Portfolio ouvert sur http://localhost:8080 - fermez cette fenetre pour arreter.';" ^
  "$t=@{'.html'='text/html; charset=utf-8';'.css'='text/css';'.js'='text/javascript';'.mjs'='text/javascript';'.svg'='image/svg+xml';'.woff2'='font/woff2';'.jpg'='image/jpeg';'.png'='image/png';'.webp'='image/webp';'.json'='application/json';'.pdf'='application/pdf';'.glsl'='text/plain'};" ^
  "while($l.IsListening){$c=$l.GetContext(); $u=[Uri]::UnescapeDataString($c.Request.Url.AbsolutePath.TrimStart('/')); if($u -eq ''){$u='index.html'};" ^
  "$f=Join-Path (Get-Location) $u; if(Test-Path $f -PathType Leaf){$b=[IO.File]::ReadAllBytes($f); $e=[IO.Path]::GetExtension($f).ToLower(); if($t[$e]){$c.Response.ContentType=$t[$e]}; $c.Response.OutputStream.Write($b,0,$b.Length)} else {$c.Response.StatusCode=404}; $c.Response.Close()}"
