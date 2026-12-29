# QA: renders every page of a PDF to PNG with Windows' own PDF engine.
# powershell -File scripts/pdf-to-png.ps1 <file.pdf> <out-dir> [width]
param([string]$Pdf, [string]$Out, [int]$Width = 720)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$ext = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asOp = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asAct = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function Wait-Op($op, $type) { $k = $asOp.MakeGenericMethod($type).Invoke($null, @($op)); $k.Wait(); $k.Result }
New-Item -ItemType Directory -Force $Out | Out-Null
$file = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path $Pdf).Path)) ([Windows.Storage.StorageFile])
$doc = Wait-Op ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
for ($i = 0; $i -lt $doc.PageCount; $i++) {
  $page = $doc.GetPage($i); $s = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
  $o = New-Object Windows.Data.Pdf.PdfPageRenderOptions; $o.DestinationWidth = $Width
  $asAct.Invoke($null, @($page.RenderToStreamAsync($s, $o))).Wait()
  $net = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($s)
  $f = [System.IO.File]::Create((Join-Path (Resolve-Path $Out).Path ('p{0:d2}.png' -f ($i + 1)))); $net.CopyTo($f); $f.Close()
}
"$($doc.PageCount) pages"
