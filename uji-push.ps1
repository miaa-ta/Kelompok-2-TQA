param([switch]$PushOnly)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
$cfg = 'safe.directory=' + $PSScriptRoot.Replace('\','/')
if (!$PushOnly) {
  $edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
  $version = (Get-Item $edge).VersionInfo.ProductVersion
  if ($version -notmatch '^\d+\.\d+\.\d+\.\d+$') { throw 'Versi Edge tidak ditemukan' }
  $temp = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ([guid]::NewGuid().ToString()))
  $zip = Join-Path $temp.FullName 'driver.zip'
  Invoke-WebRequest -UseBasicParsing "https://msedgedriver.microsoft.com/$version/edgedriver_win64.zip" -OutFile $zip
  Expand-Archive -LiteralPath $zip -DestinationPath $temp.FullName
  $env:QA_EDGE_DRIVER = Join-Path $temp.FullName 'msedgedriver.exe'
  $signature = Get-AuthenticodeSignature $env:QA_EDGE_DRIVER
  if ($signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation,') { throw 'Tanda tangan EdgeDriver tidak valid' }
  node uji-katalog.mjs '../pisangan-outdoor/pisangan-outdoor' --selenium
  if ($LASTEXITCODE) { throw 'Pengujian belum lulus. Push dihentikan.' }
}
git -c $cfg push '--force-with-lease=refs/heads/qa-pisangan-outdoor:c50e0cfae846e7fae9502b2b390a1ad0917d77d7' origin refs/heads/qa-pisangan-outdoor:refs/heads/qa-pisangan-outdoor
if ($LASTEXITCODE) { throw 'Push gagal. Periksa akses dan riwayat branch di GitHub.' }
