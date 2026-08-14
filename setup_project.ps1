# Setup directories
$dirs = @(
    "assets/css",
    "assets/js",
    "assets/images/hero",
    "assets/images/dance",
    "assets/images/drama",
    "assets/images/music",
    "assets/images/performances",
    "assets/images/instructors",
    "assets/images/students",
    "assets/images/gallery",
    "assets/images/blog",
    "assets/images/banners"
)

foreach ($dir in $dirs) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        Write-Host "Created directory: $dir"
    }
}

# Download Bootstrap 5.3.3 CSS
$bootstrapUrl = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
$bootstrapPath = "assets/css/bootstrap.min.css"
Write-Host "Downloading Bootstrap CSS from $bootstrapUrl..."
try {
    Invoke-WebRequest -Uri $bootstrapUrl -OutFile $bootstrapPath -UserAgent "Mozilla/5.0"
    Write-Host "Bootstrap CSS downloaded successfully!"
} catch {
    Write-Host "Failed to download Bootstrap CSS. Retrying..."
    Invoke-WebRequest -Uri $bootstrapUrl -OutFile $bootstrapPath -UserAgent "Mozilla/5.0"
}

# Curated Unsplash Image map
$images = @{
    "assets/images/hero/hero-bg.jpg" = "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80"
    "assets/images/hero/hero-bg-2.jpg" = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80"
    "assets/images/dance/ballet.jpg" = "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=600&q=80"
    "assets/images/dance/hiphop.jpg" = "https://images.unsplash.com/photo-1535525137272-6b990b90cf9b?auto=format&fit=crop&w=600&q=80"
    "assets/images/dance/contemporary.jpg" = "https://images.unsplash.com/photo-1508847154043-be12a62861c1?auto=format&fit=crop&w=600&q=80"
    "assets/images/dance/western.jpg" = "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80"
    "assets/images/drama/drama.jpg" = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
    "assets/images/music/music.jpg" = "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80"
    "assets/images/music/vocals.jpg" = "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?auto=format&fit=crop&w=600&q=80"
    "assets/images/music/instruments.jpg" = "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80"
    "assets/images/instructors/inst-1.jpg" = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=400&fit=crop&q=80"
    "assets/images/instructors/inst-2.jpg" = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=400&fit=crop&q=80"
    "assets/images/instructors/inst-3.jpg" = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=400&fit=crop&q=80"
    "assets/images/instructors/inst-4.jpg" = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=400&fit=crop&q=80"
    "assets/images/students/student-1.jpg" = "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=300&h=300&fit=crop&q=80"
    "assets/images/students/student-2.jpg" = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&fit=crop&q=80"
    "assets/images/students/student-3.jpg" = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&fit=crop&q=80"
    "assets/images/performances/show-1.jpg" = "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=600&q=80"
    "assets/images/performances/show-2.jpg" = "https://images.unsplash.com/photo-1503095391757-11200df53513?auto=format&fit=crop&w=600&q=80"
    "assets/images/gallery/gal-1.jpg" = "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=80"
    "assets/images/gallery/gal-2.jpg" = "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=400&q=80"
    "assets/images/gallery/gal-3.jpg" = "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=400&q=80"
    "assets/images/gallery/gal-4.jpg" = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80"
    "assets/images/gallery/gal-5.jpg" = "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80"
    "assets/images/gallery/gal-6.jpg" = "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=400&q=80"
    "assets/images/blog/blog-1.jpg" = "https://images.unsplash.com/photo-1484981138541-3d074aa97716?auto=format&fit=crop&w=600&q=80"
    "assets/images/blog/blog-2.jpg" = "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&q=80"
    "assets/images/blog/blog-3.jpg" = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80"
}

foreach ($target in $images.Keys) {
    $url = $images[$target]
    if (!(Test-Path $target)) {
        Write-Host "Downloading $target from Unsplash..."
        try {
            Invoke-WebRequest -Uri $url -OutFile $target -UserAgent "Mozilla/5.0"
        } catch {
            Write-Host "Failed to download $target. Will retry or use placeholder."
        }
    } else {
        Write-Host "$target already exists."
    }
}

Write-Host "Setup finished successfully!"
