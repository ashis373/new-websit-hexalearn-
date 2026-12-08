Add-Type -AssemblyName System.Drawing
$imgPath = "e:\xampp\htdocs\internal\website-transformation\public\hexalearn-logo.png"
$img = [System.Drawing.Image]::FromFile($imgPath)

# Crop exactly the vortex emblem (from x=0 to x=135 out of width 650, height 179)
$cropW = 135
$cropH = $img.Height
$target = New-Object System.Drawing.Bitmap($cropW, $cropH)
$g = [System.Drawing.Graphics]::FromImage($target)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

$srcRect = New-Object System.Drawing.Rectangle(0, 0, $cropW, $cropH)
$destRect = New-Object System.Drawing.Rectangle(0, 0, $cropW, $cropH)

$g.DrawImage($img, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
$outPath = "e:\xampp\htdocs\internal\website-transformation\public\hexalearn-favicon.png"
$target.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$target.Dispose()
$img.Dispose()
Write-Host "Cleanly cropped pure vortex favicon emblem!"
