# Run once the public address is known, before uploading. Safe to run again (it replaces what it added last time).
#   powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 -Url https://www.example.com
# Adds to every page: canonical link, og:url, og:image and twitter:image. Writes sitemap.xml and the Sitemap line
# in robots.txt. These need the full public address, so they are not in the pages until you run this.
param(
  [Parameter(Mandatory = $true)][string]$Url
)
$ErrorActionPreference = 'Stop'
$Url = $Url.Trim().TrimEnd('/')
if ($Url -notmatch '^https://[a-z0-9.-]+\.[a-z]{2,}$') {
  Write-Host 'Use the full https address with no path, for example https://www.ideentrix.com'
  exit 2
}
$root = $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$pages = 'index.php', 'services.php', 'packages.php', 'portfolio.php', 'about.php', 'contact.php'

foreach ($p in $pages) {
  $file = Join-Path $root $p
  $html = [IO.File]::ReadAllText($file, $utf8)
  $nl = if ($html.Contains("`r`n")) { "`r`n" } else { "`n" }
  $html = [regex]::Replace($html, '\s*<!-- site-url -->[\s\S]*?<!-- /site-url -->', '')
  $pageUrl = if ($p -eq 'index.php') { "$Url/" } else { "$Url/$p" }
  $block = @(
    '  <!-- site-url -->',
    "  <link rel=`"canonical`" href=`"$pageUrl`">",
    "  <meta property=`"og:url`" content=`"$pageUrl`">",
    "  <meta property=`"og:image`" content=`"$Url/assets/banner.webp`">",
    "  <meta name=`"twitter:image`" content=`"$Url/assets/banner.webp`">",
    '  <!-- /site-url -->'
  ) -join $nl
  $html = $html.Replace('</head>', "$block$nl</head>")
  [IO.File]::WriteAllText($file, $html, $utf8)
}

$today = (Get-Date).ToString('yyyy-MM-dd')
$urls = foreach ($p in $pages) {
  $loc = if ($p -eq 'index.php') { "$Url/" } else { "$Url/$p" }
  "  <url><loc>$loc</loc><lastmod>$today</lastmod></url>"
}
$sitemap = "<?xml version=`"1.0`" encoding=`"UTF-8`"?>`n<urlset xmlns=`"http://www.sitemaps.org/schemas/sitemap/0.9`">`n" + ($urls -join "`n") + "`n</urlset>`n"
[IO.File]::WriteAllText((Join-Path $root 'sitemap.xml'), $sitemap, $utf8)

$robotsFile = Join-Path $root 'robots.txt'
$robots = ([IO.File]::ReadAllText($robotsFile, $utf8) -split "`r?`n" | Where-Object { $_ -notmatch '^Sitemap:' -and $_ -ne '' }) -join "`n"
[IO.File]::WriteAllText($robotsFile, "$robots`n`nSitemap: $Url/sitemap.xml`n", $utf8)

Write-Host "Done: canonical and share tags on $($pages.Count) pages, sitemap.xml and robots.txt point to $Url"
