Add-Type -AssemblyName System.Drawing

$img2 = [System.Drawing.Bitmap]::FromFile('C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/.user_uploaded/media_1794480715759_3517d4af.jpg')
$w = $img2.Width
$h = $img2.Height

# Item 8 crop: bottom-left region of img2
$rect8 = [System.Drawing.Rectangle]::new(0, [int]($h * 0.65), [int]($w * 0.5), [int]($h * 0.35))
$crop8 = $img2.Clone($rect8, $img2.PixelFormat)
$crop8.Save('C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/item8_crop.png', [System.Drawing.Imaging.ImageFormat]::Png)
$crop8.Dispose()

# Item 10 & 11 crop: bottom-right region of img2
$rect10_11 = [System.Drawing.Rectangle]::new([int]($w * 0.5), [int]($h * 0.35), [int]($w * 0.5), [int]($h * 0.65))
$crop10 = $img2.Clone($rect10_11, $img2.PixelFormat)
$crop10.Save('C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/item10_11_crop.png', [System.Drawing.Imaging.ImageFormat]::Png)
$crop10.Dispose()

$img2.Dispose()
Write-Host "Images cropped successfully"

