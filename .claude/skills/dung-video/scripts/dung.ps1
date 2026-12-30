# Dựng video: mở trang vẽ bằng Chrome ẩn, nhận từng khung hình, ghép thành mp4.
param([Parameter(Mandatory)][string]$Ra,[Parameter(Mandatory)][string]$Tam,[int]$Cong=8765,[string]$Trang='index.html',[string]$Bit='2300k')
$ErrorActionPreference='Stop'
$goc=$PSScriptRoot; New-Item -ItemType Directory -Force $Tam | Out-Null
$ff=Get-ChildItem "$env:LOCALAPPDATA\CapCut\Apps\*\ffmpeg.exe" | Sort-Object LastWriteTime | Select-Object -Last 1 -Expand FullName
$cr='C:\Program Files\Google\Chrome\Application\chrome.exe'
$l=New-Object Net.HttpListener; $l.Prefixes.Add("http://localhost:$Cong/"); $l.Start()
$fs=[IO.File]::Create("$Tam\khung.mjpeg"); $xong=$false; $n=0; $dh=[Diagnostics.Stopwatch]::StartNew()
$p=Start-Process $cr -PassThru -ArgumentList '--headless=new',"--user-data-dir=`"$Tam\chrome`"",'--no-first-run',"http://localhost:$Cong/$Trang#dung"
try{ while(-not $xong){
  $w=$l.BeginGetContext($null,$null); if(-not $w.AsyncWaitHandle.WaitOne(60000)){throw "Chrome không gửi khung hình sau 60 giây (đã nhận $n)"}
  $x=$l.EndGetContext($w); $u=$x.Request.Url.AbsolutePath
  switch($u){
    '/khung'{$x.Request.InputStream.CopyTo($fs);$n++}
    '/am'{$a=[IO.File]::Create("$Tam\nhac.wav");$x.Request.InputStream.CopyTo($a);$a.Close()}
    '/xong'{$r=New-Object IO.StreamReader($x.Request.InputStream);$tt=$r.ReadToEnd();$xong=$true}
    default{ $f=Join-Path $goc ([IO.Path]::GetFileName($u)); if(Test-Path $f -PathType Leaf){$b=[IO.File]::ReadAllBytes($f);$x.Response.ContentType=$(if($f -like '*.js'){'text/javascript; charset=utf-8'}elseif($f -like '*.jpg'){'image/jpeg'}else{'text/html; charset=utf-8'});$x.Response.OutputStream.Write($b,0,$b.Length)}else{$x.Response.StatusCode=404} } }
  $x.Response.Close() } } finally { $fs.Close(); $l.Stop(); if(-not $p.HasExited){$p.CloseMainWindow()|Out-Null; Stop-Process -Id $p.Id -Force -EA SilentlyContinue} }
"Vẽ xong $n khung trong $([int]$dh.Elapsed.TotalSeconds) giây. $tt"
& $ff -y -hide_banner -loglevel error -f mjpeg -framerate 30 -i "$Tam\khung.mjpeg" -i "$Tam\nhac.wav" -vf 'scale=in_range=full:out_range=tv,format=nv12' -c:v h264_qsv -preset veryslow -b:v $Bit -maxrate 4M -bufsize 6M -c:a aac -b:a 160k -shortest -movflags +faststart $Ra
"Ghép xong sau $([int]$dh.Elapsed.TotalSeconds) giây, mã $LASTEXITCODE"; Get-Item $Ra | Select-Object Name,Length
