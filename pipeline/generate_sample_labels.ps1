param(
    [string]$OutDir = "C:\Users\WANG NAN\.gemini\antigravity\scratch\lumapack-3d\labels"
)

Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

function New-Canvas([int]$W, [int]$H, [System.Drawing.Color]$Bg) {
    $bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.Clear($Bg)
    return @{ Bmp = $bmp; G = $g }
}

function Draw-CenteredText($g, [string]$text, [string]$fontName, [float]$size, [System.Drawing.FontStyle]$style, [System.Drawing.Color]$color, [float]$cx, [float]$y, [float]$tracking = 0) {
    $font = New-Object System.Drawing.Font($fontName, $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
    $brush = New-Object System.Drawing.SolidBrush($color)
    if ($tracking -le 0) {
        $sf = New-Object System.Drawing.StringFormat
        $sf.Alignment = [System.Drawing.StringAlignment]::Center
        $g.DrawString($text, $font, $brush, $cx, $y, $sf)
        $sf.Dispose()
    } else {
        $chars = $text.ToCharArray()
        $widths = @()
        $total = 0.0
        $sf = [System.Drawing.StringFormat]::GenericTypographic
        foreach ($ch in $chars) {
            $s = $ch.ToString()
            $w = if ($s -eq " ") { $size * 0.35 } else { $g.MeasureString($s, $font, 1000, $sf).Width }
            $widths += $w
            $total += $w + $tracking
        }
        $total -= $tracking
        $x = $cx - ($total / 2.0)
        for ($i = 0; $i -lt $chars.Length; $i++) {
            $s = $chars[$i].ToString()
            if ($s -ne " ") {
                $g.DrawString($s, $font, $brush, $x, $y, $sf)
            }
            $x += $widths[$i] + $tracking
        }
    }
    $brush.Dispose()
    $font.Dispose()
}

# =====================================================================
# 1. AURA BOTANICALS — Luxury Vitamin C Serum Label (2400 x 1400)
# =====================================================================
$c = New-Canvas 2400 1400 ([System.Drawing.Color]::FromArgb(255, 246, 242, 234))
$g = $c.G

# Subtle warm paper gradient
$gradBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Point(0, 0)),
    (New-Object System.Drawing.Point(2400, 1400)),
    [System.Drawing.Color]::FromArgb(255, 249, 245, 238),
    [System.Drawing.Color]::FromArgb(255, 237, 230, 217)
)
$g.FillRectangle($gradBrush, 0, 0, 2400, 1400)
$gradBrush.Dispose()

# Deep emerald side bands & delicate gold framing
$emerald = [System.Drawing.Color]::FromArgb(255, 22, 46, 38)
$gold = [System.Drawing.Color]::FromArgb(255, 184, 146, 82)
$muted = [System.Drawing.Color]::FromArgb(255, 102, 97, 88)

$penGold = New-Object System.Drawing.Pen($gold, 4)
$g.DrawRectangle($penGold, 560, 72, 1280, 1256)
$penThin = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(140, 184, 146, 82), 2)
$g.DrawRectangle($penThin, 582, 94, 1236, 1212)
$g.DrawLine($penThin, 760, 420, 1640, 420)
$g.DrawLine($penThin, 860, 1020, 1540, 1020)

# Minimal botanical emblem
$g.DrawEllipse($penGold, 1164, 146, 72, 72)
$g.DrawEllipse($penThin, 1178, 160, 44, 44)

Draw-CenteredText $g "AURA BOTANICALS" "Georgia" 76 ([System.Drawing.FontStyle]::Regular) $emerald 1200 250 14
Draw-CenteredText $g "PARIS  ·  GENEVA" "Bahnschrift" 26 ([System.Drawing.FontStyle]::Regular) $gold 1200 356 12

Draw-CenteredText $g "LUMINOUS" "Georgia" 112 ([System.Drawing.FontStyle]::Regular) $emerald 1200 490 10
Draw-CenteredText $g "VITAMIN C + PEPTIDE" "Bahnschrift" 44 ([System.Drawing.FontStyle]::Bold) $gold 1200 638 8
Draw-CenteredText $g "CELLULAR RADIANCE SERUM" "Bahnschrift" 34 ([System.Drawing.FontStyle]::Regular) $emerald 1200 710 7

Draw-CenteredText $g "15% L-ASCORBIC ACID  |  FERULIC COMPLEX" "Bahnschrift" 28 ([System.Drawing.FontStyle]::Regular) $muted 1200 845 4
Draw-CenteredText $g "BRIGHTENING  ·  FIRMING  ·  ANTIOXIDANT" "Bahnschrift" 24 ([System.Drawing.FontStyle]::Regular) $muted 1200 905 5

Draw-CenteredText $g "30 mL  /  1.0 FL. OZ." "Bahnschrift" 36 ([System.Drawing.FontStyle]::Bold) $emerald 1200 1085 6
Draw-CenteredText $g "DERMATOLOGIST TESTED  ·  COLD PRESSED" "Bahnschrift" 22 ([System.Drawing.FontStyle]::Regular) $muted 1200 1165 5

# Side technical copy (left & right wings)
$sideFont = New-Object System.Drawing.Font("Bahnschrift", 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sideHead = New-Object System.Drawing.Font("Bahnschrift", 26, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$bSide = New-Object System.Drawing.SolidBrush($muted)
$bHead = New-Object System.Drawing.SolidBrush($emerald)
$g.DrawString("DIRECTIONS", $sideHead, $bHead, 110, 260)
$g.DrawString("Apply 3-4 drops morning`nand evening to cleansed`nskin before moisturizer.`nFollow with broad-spectrum`nSPF during daytime use.", $sideFont, $bSide, 110, 320)
$g.DrawString("KEY ACTIVES", $sideHead, $bHead, 1940, 260)
$g.DrawString("L-Ascorbic Acid 15%`nTripeptide-1 Complex`nBotanical Ferulic Acid`nSqualane + Hyaluronic", $sideFont, $bSide, 1940, 320)

$penGold.Dispose(); $penThin.Dispose(); $sideFont.Dispose(); $sideHead.Dispose(); $bSide.Dispose(); $bHead.Dispose()
$c.Bmp.Save((Join-Path $OutDir "aura_serum_label.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bmp.Dispose()

# =====================================================================
# 2. KINETIC LABS — Clinical Nootropic Supplement Label (2400 x 1200)
# =====================================================================
$c = New-Canvas 2400 1200 ([System.Drawing.Color]::FromArgb(255, 16, 18, 22))
$g = $c.G

$lime = [System.Drawing.Color]::FromArgb(255, 198, 245, 72)
$white = [System.Drawing.Color]::FromArgb(255, 244, 246, 249)
$silver = [System.Drawing.Color]::FromArgb(255, 156, 164, 176)
$panel = [System.Drawing.Color]::FromArgb(255, 26, 30, 38)

# Top & bottom neon-lime Swiss bar
$bLime = New-Object System.Drawing.SolidBrush($lime)
$bPanel = New-Object System.Drawing.SolidBrush($panel)
$g.FillRectangle($bLime, 0, 0, 2400, 26)
$g.FillRectangle($bLime, 0, 1174, 2400, 26)
$g.FillRectangle($bPanel, 640, 100, 1120, 1000)

$penGrid = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(90, 255, 255, 255), 2)
$penLime = New-Object System.Drawing.Pen($lime, 5)
$g.DrawRectangle($penGrid, 640, 100, 1120, 1000)
$g.DrawLine($penLime, 720, 310, 1680, 310)
$g.DrawLine($penGrid, 720, 825, 1680, 825)

Draw-CenteredText $g "KINETIC LABS" "Bahnschrift" 64 ([System.Drawing.FontStyle]::Bold) $white 1200 160 16
Draw-CenteredText $g "FORMULA 04  //  CLINICAL GRADE" "Consolas" 28 ([System.Drawing.FontStyle]::Bold) $lime 1200 250 5

Draw-CenteredText $g "NEURO-CORE" "Bahnschrift" 132 ([System.Drawing.FontStyle]::Bold) $white 1200 375 8
Draw-CenteredText $g "DAILY COGNITIVE & FOCUS COMPLEX" "Bahnschrift" 38 ([System.Drawing.FontStyle]::Regular) $silver 1200 540 6

# Metric pills
$g.DrawRectangle($penLime, 760, 640, 260, 120)
$g.DrawRectangle($penGrid, 1070, 640, 260, 120)
$g.DrawRectangle($penGrid, 1380, 640, 260, 120)
Draw-CenteredText $g "300mg" "Bahnschrift" 44 ([System.Drawing.FontStyle]::Bold) $lime 890 662 1
Draw-CenteredText $g "ALPHA-GPC" "Consolas" 20 ([System.Drawing.FontStyle]::Regular) $silver 890 722 2
Draw-CenteredText $g "200mg" "Bahnschrift" 44 ([System.Drawing.FontStyle]::Bold) $white 1200 662 1
Draw-CenteredText $g "L-THEANINE" "Consolas" 20 ([System.Drawing.FontStyle]::Regular) $silver 1200 722 2
Draw-CenteredText $g "500mg" "Bahnschrift" 44 ([System.Drawing.FontStyle]::Bold) $white 1510 662 1
Draw-CenteredText $g "LION'S MANE" "Consolas" 20 ([System.Drawing.FontStyle]::Regular) $silver 1510 722 2

Draw-CenteredText $g "60 VEGAN CAPSULES   ·   30-DAY SUPPLY" "Bahnschrift" 36 ([System.Drawing.FontStyle]::Bold) $white 1200 885 5
Draw-CenteredText $g "THIRD-PARTY LAB TESTED  ·  ZERO FILLERS  ·  MADE IN USA" "Consolas" 22 ([System.Drawing.FontStyle]::Regular) $silver 1200 965 2

# Supplement facts wing on left
$sfFont = New-Object System.Drawing.Font("Consolas", 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$sfBold = New-Object System.Drawing.Font("Bahnschrift", 30, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$bW = New-Object System.Drawing.SolidBrush($white)
$bS = New-Object System.Drawing.SolidBrush($silver)
$g.DrawString("SUPPLEMENT FACTS", $sfBold, $bW, 95, 160)
$g.DrawLine($penLime, 95, 212, 540, 212)
$g.DrawString("Serving Size: 2 Capsules`nServings Per Container: 30`n`nAlpha-GPC (50%)     300 mg`nL-Theanine          200 mg`nLion's Mane 10:1    500 mg`nRhodiola Rosea      150 mg`nVitamin B12         100 mcg", $sfFont, $bS, 95, 240)
$g.DrawString("BATCH #KL-2026-04`nNSF CERTIFIED FACILITY`nKINETICLABS.IO", $sfFont, $bS, 1850, 240)

$bLime.Dispose(); $bPanel.Dispose(); $penGrid.Dispose(); $penLime.Dispose(); $sfFont.Dispose(); $sfBold.Dispose(); $bW.Dispose(); $bS.Dispose()
$c.Bmp.Save((Join-Path $OutDir "kinetic_supplement_label.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bmp.Dispose()

# =====================================================================
# 3. SOLIS SPARKLING — Yuzu & White Peach Can Label (2400 x 1600)
# =====================================================================
$c = New-Canvas 2400 1600 ([System.Drawing.Color]::FromArgb(255, 250, 240, 224))
$g = $c.G

# Warm sunrise gradient background
$sunGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Point(0, 0)),
    (New-Object System.Drawing.Point(0, 1600)),
    [System.Drawing.Color]::FromArgb(255, 255, 122, 74),
    [System.Drawing.Color]::FromArgb(255, 253, 216, 148)
)
$g.FillRectangle($sunGrad, 0, 0, 2400, 1600)
$sunGrad.Dispose()

# Editorial cream arch behind brand mark
$cream = [System.Drawing.Color]::FromArgb(255, 253, 247, 236)
$deepNavy = [System.Drawing.Color]::FromArgb(255, 24, 34, 56)
$coral = [System.Drawing.Color]::FromArgb(255, 226, 78, 48)
$yuzu = [System.Drawing.Color]::FromArgb(255, 247, 188, 42)

$bCream = New-Object System.Drawing.SolidBrush($cream)
$bYuzu = New-Object System.Drawing.SolidBrush($yuzu)
$bCoral = New-Object System.Drawing.SolidBrush($coral)
$bNavy = New-Object System.Drawing.SolidBrush($deepNavy)

# Stylized sun & botanical waves
$g.FillEllipse($bYuzu, 880, 180, 640, 640)
$g.FillRectangle($bCream, 660, 480, 1080, 880)
$g.FillEllipse($bCream, 660, 220, 1080, 520)

$penNavy = New-Object System.Drawing.Pen($deepNavy, 6)
$g.DrawLine($penNavy, 820, 820, 1580, 820)
$g.DrawLine($penNavy, 920, 1140, 1480, 1140)

Draw-CenteredText $g "SPARKLING BOTANICAL TONIC" "Bahnschrift" 32 ([System.Drawing.FontStyle]::Bold) $coral 1200 355 8
Draw-CenteredText $g "SOLIS" "Georgia" 184 ([System.Drawing.FontStyle]::Bold) $deepNavy 1200 445 20
Draw-CenteredText $g "SUN-CRAFTED REFRESHMENT" "Bahnschrift" 30 ([System.Drawing.FontStyle]::Regular) $deepNavy 1200 715 9

Draw-CenteredText $g "YUZU & WHITE PEACH" "Bahnschrift" 68 ([System.Drawing.FontStyle]::Bold) $coral 1200 880 6
Draw-CenteredText $g "WITH COLD-PRESSED GINGER & L-THEANINE" "Bahnschrift" 28 ([System.Drawing.FontStyle]::Regular) $deepNavy 1200 995 4

# Zero sugar badge pill
$g.FillRectangle($bNavy, 910, 1190, 580, 86)
Draw-CenteredText $g "0g SUGAR   ·   15 CAL   ·   330 mL" "Bahnschrift" 34 ([System.Drawing.FontStyle]::Bold) $cream 1200 1213 4

# Subtle decorative circles on side wings
$g.FillEllipse($bCream, 170, 560, 260, 260)
Draw-CenteredText $g "330mL" "Bahnschrift" 52 ([System.Drawing.FontStyle]::Bold) $deepNavy 300 645 2
Draw-CenteredText $g "CHILLED" "Bahnschrift" 24 ([System.Drawing.FontStyle]::Bold) $coral 300 715 4

$g.FillEllipse($bCream, 1970, 560, 260, 260)
Draw-CenteredText $g "ZERO" "Bahnschrift" 52 ([System.Drawing.FontStyle]::Bold) $coral 2100 645 2
Draw-CenteredText $g "SUGAR" "Bahnschrift" 26 ([System.Drawing.FontStyle]::Bold) $deepNavy 2100 715 4

$bCream.Dispose(); $bYuzu.Dispose(); $bCoral.Dispose(); $bNavy.Dispose(); $penNavy.Dispose()
$c.Bmp.Save((Join-Path $OutDir "solis_can_label.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $c.Bmp.Dispose()

Write-Output "Generated 3 luxury sample labels in $OutDir"
