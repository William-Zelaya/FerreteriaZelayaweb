Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$imgDir = Join-Path $root 'img'
$jsDir = Join-Path $root 'js'
New-Item -ItemType Directory -Force -Path $imgDir, $jsDir | Out-Null

$size = 512
$bmp = New-Object System.Drawing.Bitmap $size, $size
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.Color]::Transparent)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$red = [System.Drawing.ColorTranslator]::FromHtml('#C62828')
$redBrush = New-Object System.Drawing.SolidBrush $red
$whiteBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)

# Círculo corporativo rojo.
$g.FillEllipse($redBrush, 8, 8, 496, 496)

# Anillo blanco interior delgado.
$g.DrawEllipse([System.Drawing.Pen]::new([System.Drawing.Color]::White, 10), 34, 34, 444, 444)

# Letras FZ.
$font = [System.Drawing.Font]::new('Arial', 190, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$format = New-Object System.Drawing.StringFormat
$format.Alignment = [System.Drawing.StringAlignment]::Center
$format.LineAlignment = [System.Drawing.StringAlignment]::Center
$rect = New-Object System.Drawing.RectangleF 40, 70, 432, 330
$g.DrawString('FZ', $font, $whiteBrush, $rect, $format)

# Detalle de "línea de construcción".
$g.DrawLine([System.Drawing.Pen]::new([System.Drawing.Color]::White, 14), 150, 420, 362, 420)

$bmp.Save((Join-Path $imgDir 'logo.png'), [System.Drawing.Imaging.ImageFormat]::Png)

# Versión reducida para incrustar en el QR (data URI, sin fetch).
$small = New-Object System.Drawing.Bitmap 256, 256
$sg = [System.Drawing.Graphics]::FromImage($small)
$sg.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$sg.DrawImage($bmp, 0, 0, 256, 256)
$ms = New-Object System.IO.MemoryStream
$small.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$base64 = [Convert]::ToBase64String($ms.ToArray())
$content = "window.LOGO_DATA_URL = 'data:image/png;base64,$base64';`n"
[System.IO.File]::WriteAllText((Join-Path $jsDir 'logo-data.js'), $content, [System.Text.Encoding]::UTF8)

$g.Dispose(); $bmp.Dispose(); $sg.Dispose(); $small.Dispose(); $ms.Dispose()
Write-Output "Logo generado: img/logo.png y js/logo-data.js ($($base64.Length) chars base64)"
